type RequestStatus = 'new' | 'reviewing' | 'waiting' | 'resolved' | 'closed';

type RequestAction =
  | 'start_review'
  | 'request_external_input'
  | 'mark_resolved'
  | 'close_without_resolution'
  | 'reopen';

const transitions: Record<RequestStatus, Partial<Record<RequestAction, RequestStatus>>> = {
  new: {
    start_review: 'reviewing',
    close_without_resolution: 'closed',
  },
  reviewing: {
    request_external_input: 'waiting',
    mark_resolved: 'resolved',
    close_without_resolution: 'closed',
  },
  waiting: {
    start_review: 'reviewing',
    mark_resolved: 'resolved',
    close_without_resolution: 'closed',
  },
  resolved: {
    reopen: 'reviewing',
    close_without_resolution: 'closed',
  },
  closed: {
    reopen: 'reviewing',
  },
};

export function applyRequestAction(status: RequestStatus, action: RequestAction): RequestStatus {
  const nextStatus = transitions[status][action];

  if (!nextStatus) {
    throw new Error(`Invalid request transition: ${status} -> ${action}`);
  }

  return nextStatus;
}

export function canApplyRequestAction(status: RequestStatus, action: RequestAction): boolean {
  return Boolean(transitions[status][action]);
}
