type ViewerRole = 'public' | 'member' | 'operator';

type FieldVisibility = 'public' | 'member_only' | 'operator_only';

type DisplayField = {
  label: string;
  value: string;
  visibility: FieldVisibility;
};

const allowedVisibilityByRole: Record<ViewerRole, Set<FieldVisibility>> = {
  public: new Set(['public']),
  member: new Set(['public', 'member_only']),
  operator: new Set(['public', 'member_only', 'operator_only']),
};

export function visibleFieldsForRole(fields: DisplayField[], viewerRole: ViewerRole): DisplayField[] {
  const allowed = allowedVisibilityByRole[viewerRole];
  return fields.filter((field) => allowed.has(field.visibility));
}
