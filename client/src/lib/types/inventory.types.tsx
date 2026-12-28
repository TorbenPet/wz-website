import { BaseType } from "../types";

export type InventoryItem = BaseType & {
  title: string;
  unit: string;
  minimumStock: number;
  sellingPrice: number;
  isActive: boolean;
};

export type InventoryMovement = BaseType & {
  quantity: number;
  unitPrice: number;
  missionId: number;
  purchaseItemId: number;
  inventoryItemId: number;
  type: InventoryMovementType;
};

export type PurchaseItem = BaseType & {
  purchaseId: number;
  inventoryItemId: number;
  quantity: number;
  unitPrice: number;
  remainingQuantity: number;
};

export enum InventoryMovementType {
  PURCHASE = "purchase",
  MISSION_USAGE = "missionUsage",
  CORRECTION = "correction",
  DAMAGED = "damaged",
  RETURNED = "returned",
}
