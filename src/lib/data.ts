import type { Depot, InventoryItem, HealthStatus, CategoryData } from './types';

export const DEPOTS: Depot[] = [
  { id: 'depot-1', name: 'Ankara Merkez Depo', itemCount: 102345, lastImport: '2024-07-28' },
  { id: 'depot-2', name: 'İstanbul Lojistik Merkezi', itemCount: 88765, lastImport: '2024-07-27' },
  { id: 'depot-3', name: 'İzmir Ege Deposu', itemCount: 120543, lastImport: '2024-07-29' },
  { id: 'depot-4', name: 'Adana Akdeniz Üssü', itemCount: 45009, lastImport: '2024-07-25' },
];

const sampleItems = [
  { A: 'Elektronik', B: 'Dizüstü Bilgisayar', C: 'Dell', D: 'Latitude 7420' },
  { A: 'Elektronik', B: 'Masaüstü Bilgisayar', C: 'HP', D: 'EliteDesk 800 G9' },
  { A: 'Elektronik', B: 'Monitör', C: 'Samsung', D: 'Odyssey G7' },
  { A: 'Ofis Malzemesi', B: 'Yazıcı', C: 'Brother', D: 'HL-L2350DW' },
  { A: 'Elektronik', B: 'Akıllı Telefon', C: 'Apple', D: 'iPhone 15 Pro' },
  { A: 'Elektronik', B: 'Projeksiyon Cihazı', C: 'Epson', D: 'Home Cinema 2250' },
  { A: 'Ağ Cihazları', B: 'Network Switch', C: 'Cisco', D: 'Catalyst 9300' },
  { A: 'Ofis Malzemesi', B: 'Klavye', C: 'Logitech', D: 'MX Keys' },
  { A: 'Ofis Malzemesi', B: 'Fare', C: 'Razer', D: 'DeathAdder V3' },
  { A: 'Demirbaş', B: 'Ofis Masası', C: 'Ikea', D: 'Bekant' },
  { A: 'Demirbaş', B: 'Ofis Sandalyesi', C: 'Herman Miller', D: 'Aeron' },
];

function generateSerialNumber() {
  return 'SN' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

function generateInventoryItems(count: number): InventoryItem[] {
  const items: InventoryItem[] = [];
  for (let i = 0; i < count; i++) {
    const sample = sampleItems[i % sampleItems.length];
    const depot = DEPOTS[i % DEPOTS.length];
    items.push({
      id: `item-${i + 1}`,
      depotId: depot.id,
      depotName: depot.name,
      A: sample.A,
      B: sample.B,
      C: sample.C,
      D: sample.D,
      E: generateSerialNumber(),
      F: 'Sermaye Gideri',
      G: `2024-${Math.floor(1000 + Math.random() * 9000)}`,
      H: `KNY${Math.floor(10000 + Math.random() * 90000)}`,
      I: Math.floor(500 + Math.random() * 5000),
      J: ['Ali Yılmaz', 'Ayşe Kaya', 'Mehmet Demir', 'Fatma Çelik'][i % 4],
    });
  }
  return items;
}

export const INVENTORY_ITEMS: InventoryItem[] = generateInventoryItems(250);

export const CATEGORY_DATA: CategoryData[] = [
    { name: 'Elektronik', value: 400 },
    { name: 'Ofis Malzemesi', value: 300 },
    { name: 'Demirbaş', value: 300 },
    { name: 'Ağ Cihazları', value: 200 },
    { name: 'Diğer', value: 150 },
];

export const HEALTH_STATUSES: HealthStatus[] = [
    { component: 'Veritabanı Bağlantısı', status: 'OK', details: 'Tüm depo tablolarına erişim başarılı.', lastChecked: new Date().toLocaleTimeString() },
    { component: 'Yazıcı Servisi (Brother PT-9700PC)', status: 'Warning', details: 'Yazıcı sürücüsü yanıt vermiyor. Lütfen bağlantıyı kontrol edin.', lastChecked: new Date().toLocaleTimeString() },
    { component: 'b-PAC SDK Durumu', status: 'Error', details: 'COM arayüzü bulunamadı. SDK kurulumu bozuk veya eksik.', lastChecked: new Date().toLocaleTimeString() },
    { component: 'Disk Alanı (/data)', status: 'OK', details: '256 GB / 512 GB kullanılabilir.', lastChecked: new Date().toLocaleTimeString() },
    { component: 'Şablon Dosyaları Erişimi', status: 'OK', details: 'Tüm yazdırma şablonları okunabilir durumda.', lastChecked: new Date().toLocaleTimeString() },
    { component: 'Arka Plan İşlemcisi', status: 'OK', details: 'İçe aktarma kuyruğu aktif ve çalışıyor.', lastChecked: new Date().toLocaleTimeString() },
];
