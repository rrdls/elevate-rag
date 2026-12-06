"""Profile snapshots and claim–citation–reference chain integrity (not semantics)."""

import hashlib
import html
import json
import re
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit

POLICY = {"external_sentence_citation": True, "consulted_support_required": True,
          "verified_reference_required": True, "common_knowledge_exemption": False}
ATTRIBUTION_KINDS = {"sentence", "heading", "object"}
ORIGINS = {"external", "own_result", "own_method", "own_proposal", "own_definition",
           "own_inference", "hypothesis", "organizational", "synthetic_example"}


def sha(value):
    return hashlib.sha256(value).hexdigest()


def valid_reader_context(context):
    return (isinstance(context, dict) and
            all(isinstance(context.get(k), list) and all(isinstance(x, str) and x.strip() for x in context[k])
                for k in ("assumed_knowledge", "not_assumed")) and
            isinstance(context.get("explanation_policy"), str) and bool(context["explanation_policy"].strip()))


def profile_snapshot(input_path=None, explicit=None):
    """Nearest input ancestor, never an unrelated cwd; explicit path wins."""
    location = Path(explicit).resolve() if explicit else None
    if not location and input_path:
        for parent in Path(input_path).resolve().parents:
            candidate = parent / "perfil-escrita.json"
            if candidate.is_file():
                location = candidate
                break
    if not location:
        return None
    raw = location.read_bytes()
    data = json.loads(raw.decode("utf-8"))
    if not isinstance(data, dict) or data.get("schema_version") != 1:
        raise ValueError("Perfil de escrita incompatível.")
    for key in ("language", "audience", "discipline"):
        if not isinstance(data.get(key), str) or not data[key].strip():
            raise ValueError("Campo vazio no perfil: " + key)
    context = data.get("reader_context")
    if not valid_reader_context(context):
        raise ValueError("Conhecimentos do público incompletos no perfil.")
    if data.get("citation_policy") != POLICY:
        raise ValueError("O perfil não pode dispensar a política de atribuição da skill.")
    return {"path": str(location), "sha256": sha(raw), "data": data}


def validate_profile(snapshot, contract, overrides, meaningful):
    errors = []
    if not isinstance(overrides, dict) or set(overrides) - {"audience", "reader_context"}:
        return ["Sobrescritas do público inválidas."]
    if overrides and (not meaningful(overrides.get("audience")) or not valid_reader_context(overrides.get("reader_context"))):
        errors.append("Mudança de público exige público e pressupostos próprios do pedido.")
    if snapshot is not None:
        try:
            current = profile_snapshot(explicit=snapshot["path"])
            if current != {k: v for k, v in snapshot.items() if k != "selection"}:
                errors.append("Perfil alterado: reinspecionar o texto e o público.")
            defaults = snapshot["data"]
            for field in ("language", "audience", "discipline", "reader_context"):
                if contract.get(field) != overrides.get(field, defaults[field]):
                    errors.append("Contrato diverge do perfil sem sobrescrita: " + field)
        except (OSError, UnicodeError, ValueError, TypeError, KeyError):
            errors.append("Snapshot do perfil inacessível ou inválido.")
    elif overrides:
        for field, value in overrides.items():
            if contract.get(field) != value:
                errors.append("Sobrescrita não aplicada ao contrato: " + field)
    return errors


def normalized(value):
    value = re.sub(r"<[^>]+>", "", html.unescape(value))
    return re.sub(r"\W+", "", unicodedata.normalize("NFKC", value).casefold())


def identity_matches(source, anchor, identity, verification):
    """For Crossref use actual JSON fields, not coincidences in a large blob."""
    if urlsplit(source.get("url", "")).hostname == "api.crossref.org":
        try:
            payload = json.loads(source["text"])
            record = payload["message"]
            titles = record.get("title", [])
            authors = [str(a.get("given", "")) + " " + str(a.get("family", "")) for a in record.get("author", [])]
            years = [str(record[k]["date-parts"][0][0]) for k in ("published", "published-online", "published-print", "issued") if record.get(k, {}).get("date-parts")]
            return (payload.get("status") == "ok" and
                    normalized(identity["title"]) in {normalized(t) for t in titles} and
                    any(normalized(identity["author"]) in normalized(a) for a in authors) and
                    identity["year"] in years and
                    normalized(identity["identifier"].removeprefix("https://doi.org/")) == normalized(record["DOI"]))
        except (ValueError, KeyError, TypeError, AttributeError, IndexError):
            return False
    fields = set(identity)
    if identity["year"] in {"s.d.", "n.d."}:
        if verification.get("date_state") != "undated":
            return False
        fields.remove("year")
    return all(normalized(identity[k]) in normalized(anchor["quote"]) for k in fields)


def primary_provenance(source):
    if remote_provenance(source):
        return True
    try:
        original = Path(source["original_path"])
        when = datetime.fromisoformat(source["consulted_at"].replace("Z", "+00:00"))
        return (original.is_absolute() and str(original.resolve()) != str(Path(source["path"]).resolve())
                and sha(original.read_bytes()) == source["original_sha256"]
                and when.tzinfo is not None and when <= datetime.now(timezone.utc))
    except (KeyError, OSError, ValueError, TypeError, AttributeError):
        return False


def citation_matches(token, key):
    tex = re.fullmatch(r"\\(?:cite\w*|autocite|parencite|textcite)\*?(?:\[[^\]]*\])*\{([^}]+)\}", token)
    if tex:
        return key in [k.strip() for k in tex[1].split(",")]
    bracket = re.fullmatch(r"\[([^\]]+)\]", token)
    if bracket:
        # Semicolons separate works; commas may belong to an author–year key.
        # Preserve exact matching (r1 must never match r10), including the
        # existing comma-separated numeric/BibTeX-key notation.
        entries = [entry.strip() for entry in bracket[1].split(";")]
        return any(key == entry or key in [part.strip() for part in entry.split(",")]
                   for entry in entries)
    narrative = re.fullmatch(r"([^()\[\]{}]+?)\s*\((\d{4}[a-z]?)\)", token)
    if narrative:
        # A visible narrative credit, e.g. CAIXA (2023), has the same
        # author-year identity as the exact bracket key CAIXA, 2023.
        return key == f"{narrative[1].strip()}, {narrative[2]}"
    return bool(re.fullmatch(r"\([^)]*\d{4}[^)]*\)", token) and key in token)


def remote_provenance(source):
    try:
        parsed = urlsplit(source["url"])
        when = datetime.fromisoformat(source["retrieved_at"].replace("Z", "+00:00"))
        return parsed.scheme == "https" and bool(parsed.hostname) and when.tzinfo is not None and when <= datetime.now(timezone.utc)
    except (KeyError, ValueError, TypeError, AttributeError):
        return False


def validate_attribution(units, review, sources, meaningful):
    """Require explicit, located support; a fabricated PASS does not fill gaps.

    Matching strings verifies records, NOT that the remote URL truly served them
    or that a source entails the claim. Reviewers must consult the actual sources.
    """
    errors = []
    references = {}
    keys, identities = set(), set()

    def fail(message):
        errors.append("Atribuição: " + message)

    def source_anchor(anchor, roles=None):
        if not isinstance(anchor, dict) or not meaningful(anchor.get("quote")):
            return None
        source = sources.get(anchor.get("source")) if isinstance(anchor.get("source"), str) else None
        if not source or anchor["quote"] not in source["text"] or (roles and source["role"] not in roles):
            return None
        return source

    declared = review.get("references")
    if not isinstance(declared, list):
        fail("inventário bibliográfico ausente ou inválido.")
        declared = []
    for ref in declared:
        if not isinstance(ref, dict) or not meaningful(ref.get("id")) or ref["id"] in references:
            fail("referência sem identificador único.")
            continue
        rid = ref["id"]
        references[rid] = ref
        key = ref.get("citation_key")
        if not meaningful(key) or key in keys:
            fail(rid + ": chave de citação vazia ou duplicada.")
        else:
            keys.add(key)
        identity = ref.get("identity")
        if not isinstance(identity, dict) or any(not meaningful(identity.get(k)) for k in ("title", "author", "year", "identifier")):
            fail(rid + ": identidade bibliográfica incompleta.")
            continue
        identifier = normalized(identity["identifier"])
        if identifier in identities:
            fail(rid + ": obra duplicada; reconciliar versões e chaves.")
        identities.add(identifier)
        entry = ref.get("entry")
        entry_source = source_anchor(entry, {"bibliography"})
        if not entry_source or not all(normalized(identity[k]) in normalized(entry["quote"]) for k in identity):
            fail(rid + ": entrada bibliográfica não corresponde à identidade verificada.")
        verification = ref.get("verification", {})
        if not isinstance(verification, dict):
            verification = {}
        metadata = source_anchor(verification.get("anchor"), {"metadata"})
        if verification.get("status") != "PASS" or not meaningful(verification.get("reason")) or not metadata or not primary_provenance(metadata) or metadata.get("authority") not in {"publisher", "registry", "institution", "library", "official_documentation"}:
            fail(rid + ": existência não verificada em registro primário com proveniência.")
        elif not identity_matches(metadata, verification["anchor"], identity, verification):
            fail(rid + ": título, autoria, ano ou identificador diverge da fonte de verificação.")
        status = ref.get("publication_status", {})
        if not isinstance(status, dict):
            status = {}
        status_source = source_anchor(status.get("anchor"), {"metadata", "evidence"})
        if status.get("status") != "PASS" or status.get("state") not in {"checked_no_notice", "corrected", "retracted"} or not meaningful(status.get("reason")) or not status_source or not primary_provenance(status_source):
            fail(rid + ": correções, versão e retratações sem exame localizado.")
        if status.get("state") == "retracted" and ref.get("use") != "retraction_analysis":
            fail(rid + ": obra retratada não pode fundamentar afirmação factual como válida.")
        if not isinstance(ref.get("consulted_sources"), list) or not ref["consulted_sources"]:
            fail(rid + ": conteúdo consultado não identificado.")
        else:
            for sid in ref["consulted_sources"]:
                src = sources.get(sid) if isinstance(sid, str) else None
                if not src or src["role"] != "evidence" or src.get("reference") != rid or not primary_provenance(src) or not meaningful(src.get("version")) or src.get("extent") not in {"full_text", "abstract", "excerpt"}:
                    fail(rid + ": conteúdo sem vínculo, versão, extensão ou proveniência: " + str(sid))
                    continue
                identity_check = src.get("identity_check", {})
                if (not isinstance(identity_check, dict) or identity_check.get("status") != "PASS"
                        or not meaningful(identity_check.get("reason")) or not meaningful(identity_check.get("quote"))
                        or identity_check["quote"] not in src["text"]
                        or normalized(identity["title"]) not in normalized(identity_check["quote"])):
                    fail(rid + ": identidade do conteúdo lido não confrontada com a obra: " + sid)

    expected = {u["id"] for u in units.values() if u["kind"] in ATTRIBUTION_KINDS}
    records = review.get("attribution_reviews")
    if not isinstance(records, list):
        records = []
        fail("inventário de proposições ausente.")
    seen, cited = set(), set()
    for record in records:
        if not isinstance(record, dict) or not isinstance(record.get("unit"), str) or record["unit"] not in expected or record["unit"] in seen:
            fail("unidade de atribuição desconhecida ou duplicada.")
            continue
        uid = record["unit"]
        seen.add(uid)
        unit_text = units[uid]["text"]
        if record.get("unit_sha256") != sha(unit_text.encode("utf-8")):
            fail(uid + ": snapshot da unidade de autoria não corresponde ao texto atual.")
        if record.get("status") != "PASS" or not meaningful(record.get("reason")):
            fail(uid + ": análise de autoria pendente.")
        claims = record.get("claims")
        if not isinstance(claims, list) or not claims:
            fail(uid + ": proposições não classificadas.")
            continue
        covered = set()
        for claim in claims:
            if not isinstance(claim, dict):
                fail(uid + ": proposição inválida.")
                continue
            start, end = claim.get("start"), claim.get("end")
            if type(start) is not int or type(end) is not int or not 0 <= start < end <= len(unit_text) or unit_text[start:end] != claim.get("quote"):
                fail(uid + ": trecho da proposição sem offsets exatos.")
                continue
            covered.update(range(start, end))
            origin = claim.get("origin")
            if not isinstance(origin, str) or origin not in ORIGINS:
                fail(uid + ": origem ou julgamento da proposição pendente.")
                continue
            if claim.get("status") != "PASS" or not meaningful(claim.get("reason")):
                fail(uid + ": origem ou julgamento da proposição pendente.")
            support = claim.get("support")
            if not isinstance(support, list):
                support = []
            if origin in {"external", "own_result", "own_method", "own_inference"} and not support:
                fail(uid + ": afirmação sem evidência localizada.")
            supporting_refs = set()
            for anchor in support:
                src = source_anchor(anchor, {"evidence", "original"})
                if not src or not meaningful(anchor.get("locator")):
                    fail(uid + ": evidência sem trecho consultado ou localização.")
                    continue
                if origin == "external" or src.get("reference") is not None:
                    rid = src.get("reference")
                    consulted = references.get(rid, {}).get("consulted_sources") if isinstance(rid, str) else None
                    if not isinstance(consulted, list) or src["id"] not in consulted:
                        fail(uid + ": evidência não vinculada à obra citada.")
                    else:
                        supporting_refs.add(rid)
            citations = claim.get("citations", [])
            if not isinstance(citations, list):
                citations = []
            cited_here = set()
            for citation in citations:
                if not isinstance(citation, dict):
                    fail(uid + ": citação inválida.")
                    continue
                rid, token = citation.get("reference"), citation.get("quote")
                if not isinstance(rid, str) or rid not in references or not meaningful(token) or token not in unit_text:
                    fail(uid + ": citação ausente nesta frase ou referência desconhecida.")
                    continue
                key = references[rid].get("citation_key")
                if not isinstance(key, str) or not citation_matches(token, key):
                    fail(uid + ": marca de citação não corresponde à chave bibliográfica.")
                    continue
                cited_here.add(rid)
                cited.add(rid)
                for match in re.finditer(re.escape(token), unit_text):
                    covered.update(range(match.start(), match.end()))
            if (origin == "external" and not supporting_refs) or cited_here != supporting_refs:
                fail(uid + ": cada fonte de suporte precisa de citação e cada citação de suporte específico.")
            if not isinstance(claim.get("mode"), str) or claim["mode"] not in {"paraphrase", "quotation", "authorial", "label"}:
                fail(uid + ": tratamento do texto não identificado.")
            if origin == "external" and claim.get("mode") not in {"paraphrase", "quotation"}:
                fail(uid + ": conteúdo de terceiros não é texto autoral.")
            if claim.get("mode") == "quotation" and (claim.get("quotation_delimited") is not True or not meaningful(claim.get("quotation_locator"))):
                fail(uid + ": citação literal sem delimitação e localizador.")
        if any(ch.isalnum() and i not in covered for i, ch in enumerate(unit_text)):
            fail(uid + ": partes da unidade ficaram sem análise de origem.")
    for uid in sorted(expected - seen):
        fail(uid + ": unidade não examinada para atribuição.")
    for rid in references.keys() - cited:
        fail(rid + ": referência sem citação no escopo; auditar a bibliografia usada, não a biblioteca inteira.")
    return errors
