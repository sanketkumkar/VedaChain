export enum UserRole {
  FARMER = 'FARMER',
  PROCESSOR = 'PROCESSOR',
  LAB = 'LAB',
  CONSUMER = 'CONSUMER',
  DASHBOARD = 'DASHBOARD'
}

export enum EventType {
  COLLECTION = 'CollectionEvent',
  PROCESSING = 'ProcessingStep',
  QUALITY_TEST = 'QualityTest',
  MANUFACTURING = 'Manufacturing'
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
}

export interface BlockchainBlock {
  index: number;
  timestamp: string;
  previousHash: string;
  hash: string;
  data: TransactionData;
  validatorSignature: string; // Simulating smart contract validation result
}

export interface TransactionData {
  id: string; // UUID
  batchId: string; // Links all steps together
  type: EventType;
  actor: string;
  location: GeoLocation;
  details: Record<string, any>;
  metadata: {
    // FHIR-style basic metadata
    resourceType: string;
    status: 'active' | 'completed' | 'verified';
  };
}

export interface VerificationResult {
  isValid: boolean;
  message: string;
  complianceScore: number;
}