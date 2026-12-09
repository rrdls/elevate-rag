import type { SearchFilters } from './lab';
import { SelectField } from './select-field';

export type Metadata = {
  source_id?: string;
  country?: 'BR' | 'PT';
  revision?: string;
  valid_from?: string;
  valid_to?: string;
};

export function MetadataDetails({ metadata }: { metadata?: Metadata }) {
  const rows = [
    ['ID na fonte', metadata?.source_id], ['País', metadata?.country],
    ['Revisão', metadata?.revision], ['Válido desde', metadata?.valid_from], ['Válido até', metadata?.valid_to],
  ].filter(([, value]) => value);
  return rows.length ? <dl>{rows.map(([label, value]) => <div className="metadata-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    : <p className="source-note">Sem metadados adicionais.</p>;
}

function CountryField({ value, onChange }: {value?: Metadata['country']; onChange: (value?: Metadata['country']) => void}) {
  return <SelectField label="País" disabled={false} value={value ?? 'any'} options={[
    ['any', 'Qualquer país'], ['BR', 'Brasil'], ['PT', 'Portugal'],
  ]} onChange={next => onChange(next === 'BR' || next === 'PT' ? next : undefined)}/>;
}

export function DocumentMetadataFields({ value, onChange, disabled }: {
  value: Metadata; onChange: (value: Metadata) => void; disabled: boolean;
}) {
  return <fieldset className="metadata-fields" disabled={disabled}>
    <label>ID na fonte<input className="field-control" maxLength={120} value={value.source_id ?? ''}
      placeholder="Opcional" onChange={event => onChange({...value, source_id: event.target.value.trimStart() || undefined})}/></label>
    <CountryField value={value.country} onChange={country => onChange({...value, country})}/>
    <label>Revisão<input className="field-control" maxLength={80} value={value.revision ?? ''}
      placeholder="Ex. v3" onChange={event => onChange({...value, revision: event.target.value.trimStart() || undefined})}/></label>
    <label>Válido desde<input type="date" className="field-control" value={value.valid_from ?? ''}
      onChange={event => onChange({...value, valid_from: event.target.value || undefined})}/></label>
    <label>Válido até<input type="date" className="field-control" min={value.valid_from} value={value.valid_to ?? ''}
      onChange={event => onChange({...value, valid_to: event.target.value || undefined})}/></label>
  </fieldset>;
}

export function SearchFilterFields({ value, onChange }: { value: SearchFilters; onChange: (value: SearchFilters) => void }) {
  return <div className="metadata-fields">
    <CountryField value={value.country ?? undefined} onChange={country => onChange({...value, country})}/>
    <label>Vigente em<input type="date" className="field-control" value={value.valid_on ?? ''}
      onChange={event => onChange({...value, valid_on: event.target.value || undefined})}/></label>
    <label>Revisão<input className="field-control" maxLength={80} value={value.revision ?? ''}
      placeholder="Qualquer revisão" onChange={event => onChange({...value, revision: event.target.value.trimStart() || undefined})}/></label>
  </div>;
}
