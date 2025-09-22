export const Status = {
  Pending: 'pending',
  Approved: 'approved',
  Rejected: 'rejected',
} as const;

export type StatusType = (typeof Status)[keyof typeof Status];
