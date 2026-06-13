import { generateId } from "../../../shared/utils/generateId.js";

export type SyncLogProps = {
  id?: string;
  action: string;
  status: "success" | "error";
  message: string;
  metadata?: Record<string, unknown>;
  createdAt?: string;
};

export class SyncLog {
  id: string;
  action: string;
  status: "success" | "error";
  message: string;
  metadata?: Record<string, unknown>;
  createdAt: string;

  constructor(props: SyncLogProps) {
    this.id = props.id ?? generateId();
    this.action = props.action;
    this.status = props.status;
    this.message = props.message;
    this.metadata = props.metadata;
    this.createdAt = props.createdAt ?? new Date().toISOString();
  }
}
