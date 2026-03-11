import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  LayoutDashboard, 
  DollarSign, 
  Gem, 
  MapPin, 
  History, 
  Settings,
  BarChart3,
  Calculator,
  Plus,
  Edit,
  Trash2,
  X
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { usePrices } from '@/hooks/usePrices'
import { formatNumber } from '@/lib/utils'

const mockRates = [
  { id: 1, currency: 'USD', market: 'صنعاء', buy: 535, sell: 540, updated: '2024-03-10 14:30' },
  { id: 2, currency: 'SAR', market: 'صنعاء', buy: 140, sell: 142, updated: '2024-03-10 14:30' },
  { id: 3, currency: 'USD', market: 'عدن', buy: 1530, sell: 1545, updated: '2024-03-10 14:30' },
  { id: 4, currency: 'SAR', market: 'عدن', buy: 405, sell: 410, updated: '2024-03-10 14:30' },
]

const mockGold = [
  { id: 1, karat: '24K', buy: 32000, sell: 32500, updated: '2024-03-10 14:30' },
  { id: 2, karat: '21K', buy: 28000, sell: 28500, updated: '2024-03-10 14:30' },
  { id: 3, karat: '18K', buy: 24000, sell: 24500, updated: '2024-03-10 14:30' },
]

const mockMarkets = [
  { id: 1, name: 'صنعاء', nameAr: 'Sanaa', active: true },
  { id: 2, name: 'عدن', nameAr: 'Aden', active: true },
]

const mockCurrencies = [
  { id: 1, name: 'دولار أمريكي', code: 'USD', symbol: '$', active: true },
  { id: 2, name: 'ريال سعودي', code: 'SAR', symbol: 'ر.س', active: true },
  { id: 3, name: 'يورو', code: 'EUR', symbol: '€', active: false },
]

const tabs = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'rates', label: 'أسعار العملات', icon: DollarSign },
  { id: 'gold', label: 'أسعار الذهب', icon: Gem },
  { id: 'markets', label: 'الأسواق', icon: MapPin },
  { id: 'currencies', label: 'العملات', icon: DollarSign },
]

export function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('add')
  const { data: prices } = usePrices()

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard prices={prices} />
      case 'rates':
        return <RatesTab onAdd={() => { setModalType('add'); setShowModal(true); }} />
      case 'gold':
        return <GoldTab onAdd={() => { setModalType('add'); setShowModal(true); }} />
      case 'markets':
        return <MarketsTab onAdd={() => { setModalType('add'); setShowModal(true); }} />
      case 'currencies':
        return <CurrenciesTab onAdd={() => { setModalType('add'); setShowModal(true); }} />
      default:
        return <AdminDashboard prices={prices} />
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-40 glass border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-emerald-500" />
              <h1 className="text-lg font-bold">لوحة الإدارة</h1>
            </div>
            <Link to="/">
              <Button variant="outline" size="sm">العودة للموقع</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 flex gap-6">
        {/* Sidebar */}
        <aside className="w-56 shrink-0 hidden md:block">
          <Card className="p-2">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </Card>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {renderContent()}
        </main>
      </div>

      {/* Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {modalType === 'add' ? 'إضافة جديد' : 'تعديل'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <label className="text-sm font-medium mb-2 block">السوق</label>
              <select className="w-full h-10 rounded-md border bg-background px-3">
                <option>صنعاء</option>
                <option>عدن</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">سعر الشراء</label>
              <Input type="number" placeholder="0" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">سعر البيع</label>
              <Input type="number" placeholder="0" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">إلغاء</Button>
            </DialogClose>
            <Button>حفظ</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function AdminDashboard({ prices }) {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-xs text-slate-500">سعر USD صنعائي</p>
          <p className="text-2xl font-black text-emerald-600">{formatNumber(prices?.sanaa?.usd?.buy || 0)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500">سعر USD عدني</p>
          <p className="text-2xl font-black text-blue-600">{formatNumber(prices?.aden?.usd?.buy || 0)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500">ذهب عيار 21</p>
          <p className="text-2xl font-black text-yellow-600">{formatNumber(prices?.gold?.k21?.buy || 0)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-slate-500">آخر تحديث</p>
          <p className="text-lg font-bold">{prices?.last_update || '---'}</p>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>إجراءات سريعة</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-3">
          <Button><Plus className="w-4 h-4 mr-2" />إضافة سعر عملة</Button>
          <Button variant="outline"><Plus className="w-4 h-4 mr-2" />إضافة سعر ذهب</Button>
        </CardContent>
      </Card>
    </div>
  )
}

function RatesTab({ onAdd }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>أسعار العملات</CardTitle>
        <Button size="sm" onClick={onAdd}><Plus className="w-4 h-4 mr-2" />إضافة</Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>العملة</TableHead>
              <TableHead>السوق</TableHead>
              <TableHead>شراء</TableHead>
              <TableHead>بيع</TableHead>
              <TableHead>آخر تحديث</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockRates.map((rate) => (
              <TableRow key={rate.id}>
                <TableCell className="font-medium">{rate.currency}</TableCell>
                <TableCell>{rate.market}</TableCell>
                <TableCell>{formatNumber(rate.buy)}</TableCell>
                <TableCell>{formatNumber(rate.sell)}</TableCell>
                <TableCell className="text-slate-500">{rate.updated}</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-red-500"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function GoldTab({ onAdd }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>أسعار الذهب</CardTitle>
        <Button size="sm" onClick={onAdd}><Plus className="w-4 h-4 mr-2" />إضافة</Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>العيار</TableHead>
              <TableHead>شراء</TableHead>
              <TableHead>بيع</TableHead>
              <TableHead>آخر تحديث</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockGold.map((gold) => (
              <TableRow key={gold.id}>
                <TableCell className="font-medium">
                  <Badge variant="gold">{gold.karat}</Badge>
                </TableCell>
                <TableCell>{formatNumber(gold.buy)}</TableCell>
                <TableCell>{formatNumber(gold.sell)}</TableCell>
                <TableCell className="text-slate-500">{gold.updated}</TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-red-500"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function MarketsTab({ onAdd }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>الأسواق</CardTitle>
        <Button size="sm" onClick={onAdd}><Plus className="w-4 h-4 mr-2" />إضافة</Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>الاسم</TableHead>
              <TableHead>الاسم بالإنجليزية</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockMarkets.map((market) => (
              <TableRow key={market.id}>
                <TableCell className="font-medium">{market.name}</TableCell>
                <TableCell>{market.nameAr}</TableCell>
                <TableCell>
                  <Badge variant={market.active ? 'success' : 'secondary'}>
                    {market.active ? 'نشط' : 'غير نشط'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-red-500"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function CurrenciesTab({ onAdd }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>العملات</CardTitle>
        <Button size="sm" onClick={onAdd}><Plus className="w-4 h-4 mr-2" />إضافة</Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>الاسم</TableHead>
              <TableHead>الرمز</TableHead>
              <TableHead>الرمز الدولي</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockCurrencies.map((currency) => (
              <TableRow key={currency.id}>
                <TableCell className="font-medium">{currency.name}</TableCell>
                <TableCell>{currency.symbol}</TableCell>
                <TableCell>{currency.code}</TableCell>
                <TableCell>
                  <Badge variant={currency.active ? 'success' : 'secondary'}>
                    {currency.active ? 'نشط' : 'غير نشط'}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon"><Edit className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="icon" className="text-red-500"><Trash2 className="w-4 h-4" /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
