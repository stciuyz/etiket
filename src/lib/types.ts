export type Depot = {
  id: string;
  name: string;
  itemCount: number;
  lastImport: string;
};

export type InventoryItem = {
  id: string;
  depotId: string;
  depotName: string;
  A: string; // Taşınır Listesi
  B: string; // Taşınır Tanımı
  C: string; // Marka
  D: string; // Model
  E: string; // Seri No
  F: string; // Bütçe Türü
  G: string; // Sicil No
  H: string; // Künye No
  I: number; // Fiyat
  J: string; // Zimmet Sahibi
  [key: string]: any; // Allow for other 48 columns
};

export type HealthStatus = {
  component: string;
  status: 'OK' | 'Warning' | 'Error';
  details: string;
  lastChecked: string;
};

export type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
};

export type User = {
  name: string;
  email: string;
  role: 'admin' | 'user';
};

export type CategoryData = {
    name: string;
    value: number;
}
