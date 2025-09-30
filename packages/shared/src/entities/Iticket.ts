
export interface ITicket {
  id: string; 
  requesterId: string;
  categoryId: string;
  title: string;
  currentStatus: string;
  dynamicFieldsData: Record<string, any>; 
  firstResponseTargetAt: Date;
  resolutionTargetAt: Date;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}