import React, { useState, useEffect } from 'react';
import { Home, Zap, Wifi, Shield, ShoppingCart, Utensils, Car, Heart, Shirt, Plane, Wrench, Wallet, Plus, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, TrendingUp, TrendingDown, PiggyBank, X, Edit3, Trash2, Check, Briefcase, Monitor, Phone, Dog, MoreHorizontal, Calendar, ArrowRight, Package, Download, Printer } from 'lucide-react';

const iconMap = { Home, Zap, Wifi, Shield, ShoppingCart, Utensils, Car, Heart, Shirt, Plane, Wrench, Wallet, Briefcase, Monitor, Phone, Dog, MoreHorizontal, TrendingUp, PiggyBank, Calendar, Package };
const formatCurrency = (a) => new Intl.NumberFormat('de-AT', { style: 'currency', currency: 'EUR' }).format(a);
const formatPercent = (v) => new Intl.NumberFormat('de-AT', { style: 'percent', maximumFractionDigits: 1 }).format(v);
const getMonthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const getMonthName = (k) => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('de-AT', { month: 'long', year: 'numeric' }); };
const getShortMonth = (k) => { const [y, m] = k.split('-').map(Number); return new Date(y, m - 1, 1).toLocaleDateString('de-AT', { month: 'short' }); };
const getShortMonthNext = (k) => { const [y, m] = k.split('-').map(Number); return new Date(y, m, 1).toLocaleDateString('de-AT', { month: 'short' }); };
const genId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);
const weeks = [{ label: 'W1', range: '1-7' }, { label: 'W2', range: '8-14' }, { label: 'W3', range: '15-21' }, { label: 'W4', range: '22-31' }];

// Template für neue Monate - Kategorien ohne Zahlen
const defaultTemplate = {
  income: [{ id: 'i1', name: 'Gehalt', amount: 0, icon: 'Briefcase', desc: '' }],
  fixedCosts: [
    { id: 'f1', name: 'Miete', amount: 0, icon: 'Home', desc: '' },
    { id: 'f2', name: 'Strom', amount: 0, icon: 'Zap', desc: '' },
    { id: 'f3', name: 'Internet', amount: 0, icon: 'Wifi', desc: '' },
    { id: 'f4', name: 'Versicherung', amount: 0, icon: 'Shield', desc: '' },
    { id: 'f5', name: 'Handy', amount: 0, icon: 'Phone', desc: '' },
    { id: 'f6', name: 'Sonstiges', amount: 0, icon: 'MoreHorizontal', desc: '' }
  ],
  variableCosts: [
    { id: 'v1', name: 'Lebensmittel', amount: 0, icon: 'ShoppingCart', desc: '' },
    { id: 'v2', name: 'Ausgehen', amount: 0, icon: 'Utensils', desc: '' },
    { id: 'v3', name: 'Auto', amount: 0, icon: 'Car', desc: '' },
    { id: 'v4', name: 'Gesundheit', amount: 0, icon: 'Heart', desc: '' },
    { id: 'v5', name: 'Kleidung', amount: 0, icon: 'Shirt', desc: '' },
    { id: 'v6', name: 'Hund', amount: 0, icon: 'Dog', desc: '' },
    { id: 'v7', name: 'Sonstiges', amount: 0, icon: 'MoreHorizontal', desc: '' }
  ],
  savings: [
    { id: 's1', name: 'Notgroschen', amount: 0, icon: 'PiggyBank', desc: '', target: 0, saved: 0 },
    { id: 's2', name: 'Urlaub', amount: 0, icon: 'Plane', desc: '', target: 0, saved: 0 },
    { id: 's3', name: 'Hund', amount: 0, icon: 'Dog', desc: '', target: 0, saved: 0 }
  ],
  rollover: 0,
  weekly: {}
};

// Januar 2026 - Beispiel MIT Zahlen
const janData = {
  income: [{ id: 'i1', name: 'Gehalt', amount: 1700, icon: 'Briefcase', desc: 'Nettogehalt' }],
  fixedCosts: [
    { id: 'f1', name: 'Miete', amount: 650, icon: 'Home', desc: 'Warmmiete' },
    { id: 'f2', name: 'Strom', amount: 45, icon: 'Zap', desc: '' },
    { id: 'f3', name: 'Internet', amount: 30, icon: 'Wifi', desc: '' },
    { id: 'f4', name: 'Versicherung', amount: 80, icon: 'Shield', desc: '' },
    { id: 'f5', name: 'Handy', amount: 20, icon: 'Phone', desc: '' },
    { id: 'f6', name: 'Sonstiges', amount: 25, icon: 'MoreHorizontal', desc: 'GEZ, Kontoführung' }
  ],
  variableCosts: [
    { id: 'v1', name: 'Lebensmittel', amount: 300, icon: 'ShoppingCart', desc: '' },
    { id: 'v2', name: 'Ausgehen', amount: 80, icon: 'Utensils', desc: '' },
    { id: 'v3', name: 'Auto', amount: 100, icon: 'Car', desc: 'Tanken, Wartung' },
    { id: 'v4', name: 'Gesundheit', amount: 30, icon: 'Heart', desc: '' },
    { id: 'v5', name: 'Kleidung', amount: 40, icon: 'Shirt', desc: '' },
    { id: 'v6', name: 'Hund', amount: 60, icon: 'Dog', desc: 'Futter, Tierarzt' },
    { id: 'v7', name: 'Sonstiges', amount: 40, icon: 'MoreHorizontal', desc: '' }
  ],
  savings: [
    { id: 's1', name: 'Notgroschen', amount: 50, icon: 'PiggyBank', desc: '', target: 3000, saved: 800 },
    { id: 's2', name: 'Urlaub', amount: 50, icon: 'Plane', desc: '', target: 1200, saved: 400 },
    { id: 's3', name: 'Hund', amount: 30, icon: 'Dog', desc: 'Tierarzt-Rücklage', target: 500, saved: 150 }
  ],
  rollover: 0,
  weekly: { v1: { w1: 70, w2: 80, w3: 75, w4: 65 }, v2: { w1: 20, w2: 15, w3: 25, w4: 15 } }
};

const Card = ({ children, className = '' }) => <div className={`bg-white rounded-2xl border border-[#E8E4DC] shadow-sm ${className}`}>{children}</div>;
const Bar = ({ value }) => <div className="w-full h-2 bg-[#E8E4DC] rounded-full overflow-hidden"><div className={`h-full rounded-full ${value >= 1 ? 'bg-red-500' : value >= 0.8 ? 'bg-amber-500' : 'bg-[#8B7355]'}`} style={{ width: `${Math.min(100, value * 100)}%` }} /></div>;

const Modal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, background: 'rgba(0,0,0,0.4)' }}>
      <div style={{ background: 'white', borderRadius: 16, width: '100%', maxWidth: 400, maxHeight: '90vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #E8E4DC' }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{title}</h2>
          <button onClick={onClose} style={{ padding: 8, borderRadius: 8, border: 'none', background: '#F5F1E8', cursor: 'pointer' }}><X style={{ width: 20, height: 20 }} /></button>
        </div>
        {children}
      </div>
    </div>
  );
};

const EditModal = ({ open, onClose, item, onSave, type }) => {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const [target, setTarget] = useState('');
  const [saved, setSaved] = useState('');
  
  useEffect(() => { if (open) { setName(item?.name || ''); setAmount(item?.amount?.toString() || ''); setDesc(item?.desc || ''); setTarget(item?.target?.toString() || ''); setSaved(item?.saved?.toString() || ''); } }, [item, open]);
  
  const save = () => { onSave({ id: item?.id || genId(), name, amount: parseFloat(amount) || 0, icon: item?.icon || 'Package', desc, ...(type === 'savings' && { target: parseFloat(target) || 0, saved: parseFloat(saved) || 0 }) }); onClose(); };
  
  return (
    <Modal open={open} onClose={onClose} title={type === 'income' ? 'Einnahme' : type === 'savings' ? 'Rücklage' : 'Posten'}>
      <div style={{ padding: 20, overflowY: 'auto', flex: 1 }}>
        <div style={{ marginBottom: 16 }}><label style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Name</label><input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 12, background: '#F5F1E8', border: '1px solid #E8E4DC', borderRadius: 12, fontSize: 16, boxSizing: 'border-box' }} /></div>
        <div style={{ marginBottom: 16 }}><label style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Betrag (€)</label><input type="number" value={amount} onChange={e => setAmount(e.target.value)} style={{ width: '100%', padding: 12, background: '#F5F1E8', border: '1px solid #E8E4DC', borderRadius: 12, fontSize: 16, boxSizing: 'border-box' }} /></div>
        <div style={{ marginBottom: 16 }}><label style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Beschreibung</label><input value={desc} onChange={e => setDesc(e.target.value)} style={{ width: '100%', padding: 12, background: '#F5F1E8', border: '1px solid #E8E4DC', borderRadius: 12, fontSize: 16, boxSizing: 'border-box' }} /></div>
        {type === 'savings' && (<><div style={{ marginBottom: 16 }}><label style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Zielbetrag (€)</label><input type="number" value={target} onChange={e => setTarget(e.target.value)} style={{ width: '100%', padding: 12, background: '#F5F1E8', border: '1px solid #E8E4DC', borderRadius: 12, fontSize: 16, boxSizing: 'border-box' }} /></div><div style={{ marginBottom: 16 }}><label style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Bereits gespart (€)</label><input type="number" value={saved} onChange={e => setSaved(e.target.value)} style={{ width: '100%', padding: 12, background: '#F5F1E8', border: '1px solid #E8E4DC', borderRadius: 12, fontSize: 16, boxSizing: 'border-box' }} /></div></>)}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, padding: '16px 20px', borderTop: '1px solid #E8E4DC', background: '#FAFAF8', borderRadius: '0 0 16px 16px' }}>
        <button onClick={onClose} style={{ padding: '12px 20px', fontSize: 14, fontWeight: 500, borderRadius: 12, background: '#F5F1E8', color: '#1A1A1A', border: '1px solid #E8E4DC', cursor: 'pointer' }}>Abbrechen</button>
        <button onClick={save} style={{ padding: '12px 20px', fontSize: 14, fontWeight: 500, borderRadius: 12, background: '#8B7355', color: 'white', border: 'none', cursor: 'pointer' }}>Speichern</button>
      </div>
    </Modal>
  );
};

const Item = ({ item, onEdit, onDelete, type, total }) => {
  const Icon = iconMap[item.icon] || Package;
  const pct = total > 0 ? item.amount / total : 0;
  const sPct = item.target ? item.saved / item.target : 0;
  return (
    <div className="group flex items-start gap-4 py-4 px-5 hover:bg-[#FAFAF8]">
      <div className="p-2.5 rounded-xl bg-[#F5F1E8]"><Icon className="w-5 h-5 text-[#1A1A1A]" /></div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between mb-1"><span className="font-medium text-[#1A1A1A]">{item.name}</span><span className="font-semibold">{formatCurrency(item.amount)}</span></div>
        {item.desc && <p className="text-sm text-[#6B6B6B] mb-2">{item.desc}</p>}
        {type === 'savings' && item.target > 0 && (<><div className="flex justify-between text-sm text-[#6B6B6B] mb-2"><span>{formatCurrency(item.saved)} / {formatCurrency(item.target)}</span><span>{formatPercent(sPct)}</span></div><Bar value={sPct} /></>)}
        {type !== 'savings' && total > 0 && <div className="flex items-center gap-3 mt-2"><div className="flex-1"><Bar value={pct} /></div><span className="text-sm text-[#6B6B6B] w-12 text-right">{formatPercent(pct)}</span></div>}
      </div>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100">
        <button onClick={() => onEdit(item)} className="p-2 rounded-lg text-[#6B6B6B] hover:bg-[#F5F1E8]"><Edit3 className="w-4 h-4" /></button>
        <button onClick={() => onDelete(item.id)} className="p-2 rounded-lg text-[#6B6B6B] hover:text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
      </div>
    </div>
  );
};

// Variable Kosten Item - aufklappbar mit Wochenbudgets
const VariableItem = ({ item, onEdit, onDelete, total, weekly, onUpdateWeekly }) => {
  const [isOpen, setIsOpen] = useState(false);
  const Icon = iconMap[item.icon] || Package;
  const pct = total > 0 ? item.amount / total : 0;
  const weeklyBudget = item.amount / 4;
  const w = weekly || {};
  const spent = (w.w1 || 0) + (w.w2 || 0) + (w.w3 || 0) + (w.w4 || 0);
  const rest = item.amount - spent;
  
  return (
    <div className="border-b border-[#E8E4DC]/50 last:border-b-0">
      <div className="group flex items-start gap-4 py-4 px-5 hover:bg-[#FAFAF8]">
        <button onClick={() => setIsOpen(!isOpen)} className="p-2.5 rounded-xl bg-[#F5F1E8] hover:bg-[#E8E4DC] transition-colors">
          <Icon className="w-5 h-5 text-[#1A1A1A]" />
        </button>
        
        <button onClick={() => setIsOpen(!isOpen)} className="flex-1 min-w-0 text-left">
          <div className="flex justify-between mb-1">
            <span className="font-medium text-[#1A1A1A]">{item.name}</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{formatCurrency(item.amount)}</span>
              {isOpen ? <ChevronUp className="w-4 h-4 text-[#6B6B6B]" /> : <ChevronDown className="w-4 h-4 text-[#6B6B6B]" />}
            </div>
          </div>
          {total > 0 && (
            <div className="flex items-center gap-3 mt-2">
              <div className="flex-1"><Bar value={pct} /></div>
              <span className="text-sm text-[#6B6B6B] w-12 text-right">{formatPercent(pct)}</span>
            </div>
          )}
        </button>
        
        <div className="flex gap-1 opacity-0 group-hover:opacity-100">
          <button onClick={() => onEdit(item)} className="p-2 rounded-lg text-[#6B6B6B] hover:bg-[#F5F1E8]"><Edit3 className="w-4 h-4" /></button>
          <button onClick={() => onDelete(item.id)} className="p-2 rounded-lg text-[#6B6B6B] hover:text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
        </div>
      </div>
      
      {isOpen && (
        <div className="bg-[#FAFAF8] px-5 py-4 mx-3 mb-3 rounded-xl">
          <div className="text-xs font-medium text-[#6B6B6B] mb-3 uppercase tracking-wide">Wochenbudget (je {formatCurrency(weeklyBudget)})</div>
          
          <div className="space-y-3">
            {weeks.map((wk, i) => {
              const key = `w${i + 1}`;
              const val = w[key] || 0;
              const weekPct = weeklyBudget > 0 ? val / weeklyBudget : 0;
              return (
                <div key={key} className="flex items-center gap-3">
                  <div className="w-20 text-sm">
                    <div className="font-medium text-[#1A1A1A]">{wk.label}</div>
                    <div className="text-xs text-[#6B6B6B]">{wk.range}</div>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={val || ''}
                    onChange={e => onUpdateWeekly(item.id, key, parseFloat(e.target.value) || 0)}
                    className="w-24 px-3 py-2 text-sm bg-white border border-[#E8E4DC] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8B7355] focus:border-transparent"
                    placeholder="0,00"
                  />
                  <div className="flex-1"><Bar value={weekPct} /></div>
                  <span className={`text-sm w-20 text-right ${weekPct > 1 ? 'text-red-600 font-medium' : 'text-[#6B6B6B]'}`}>
                    / {formatCurrency(weeklyBudget)}
                  </span>
                </div>
              );
            })}
          </div>
          
          <div className="mt-4 pt-3 border-t border-[#E8E4DC] flex justify-between items-center">
            <div className="text-sm">
              <span className="text-[#6B6B6B]">Ausgegeben: </span>
              <span className="font-semibold text-[#1A1A1A]">{formatCurrency(spent)}</span>
              <span className="text-[#6B6B6B]"> von {formatCurrency(item.amount)}</span>
            </div>
            <div className={`text-sm font-semibold ${rest < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
              {rest >= 0 ? `Rest: ${formatCurrency(rest)}` : `Über Budget: ${formatCurrency(Math.abs(rest))}`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Section = ({ title, total, pct, icon: Icon, children, onAdd, color }) => {
  const [open, setOpen] = useState(true);
  return (
    <Card>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 hover:bg-[#FAFAF8]">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl" style={{ background: `${color}15` }}><Icon className="w-5 h-5" style={{ color }} /></div>
          <div className="text-left"><h3 className="font-semibold text-[#1A1A1A]">{title}</h3>{pct !== undefined && <p className="text-sm text-[#6B6B6B]">{formatPercent(pct)} des Budgets</p>}</div>
        </div>
        <div className="flex items-center gap-4"><span className="font-bold text-lg">{formatCurrency(total)}</span>{open ? <ChevronUp className="w-5 h-5 text-[#6B6B6B]" /> : <ChevronDown className="w-5 h-5 text-[#6B6B6B]" />}</div>
      </button>
      {open && <div className="border-t border-[#E8E4DC]">{children}<div className="px-5 py-3 bg-[#FAFAF8]"><button onClick={onAdd} className="flex items-center gap-2 text-sm font-medium text-[#8B7355]"><Plus className="w-4 h-4" />Hinzufügen</button></div></div>}
    </Card>
  );
};

const YTDView = ({ allData, year, onTransfer }) => {
  const months = [];
  for (let m = 1; m <= 12; m++) {
    const key = `${year}-${String(m).padStart(2, '0')}`;
    const d = allData[key] || emptyMonth;
    const inc = d.income?.reduce((s, x) => s + x.amount, 0) || 0;
    const fix = d.fixedCosts?.reduce((s, x) => s + x.amount, 0) || 0;
    const varPlan = d.variableCosts?.reduce((s, x) => s + x.amount, 0) || 0;
    const sav = d.savings?.reduce((s, x) => s + x.amount, 0) || 0;
    let varAct = 0;
    if (d.weekly) Object.values(d.weekly).forEach(w => { varAct += (w.w1||0)+(w.w2||0)+(w.w3||0)+(w.w4||0); });
    const budget = inc + (d.rollover || 0);
    const net = budget - fix - varAct - sav;
    const notSpent = varPlan - varAct;
    months.push({ key, name: getShortMonth(key), inc, fix, varPlan, varAct, sav, net, notSpent: notSpent > 0 ? notSpent : 0, rate: budget > 0 ? net / budget : 0, hasData: inc > 0 });
  }
  const ytd = months.reduce((a, m) => ({ inc: a.inc + m.inc, fix: a.fix + m.fix, varAct: a.varAct + m.varAct, sav: a.sav + m.sav, net: a.net + m.net, notSpent: a.notSpent + m.notSpent }), { inc: 0, fix: 0, varAct: 0, sav: 0, net: 0, notSpent: 0 });
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4"><p className="text-sm text-[#6B6B6B]">Einnahmen YTD</p><p className="text-xl font-bold">{formatCurrency(ytd.inc)}</p></Card>
        <Card className="p-4"><p className="text-sm text-[#6B6B6B]">Ausgaben YTD</p><p className="text-xl font-bold">{formatCurrency(ytd.fix + ytd.varAct + ytd.sav)}</p></Card>
        <Card className="p-4"><p className="text-sm text-[#6B6B6B]">Gespart YTD</p><p className="text-xl font-bold text-emerald-600">{formatCurrency(ytd.net)}</p></Card>
        <Card className="p-4"><p className="text-sm text-[#6B6B6B]">Nicht ausgegeben</p><p className="text-xl font-bold text-[#8B7355]">{formatCurrency(ytd.notSpent)}</p></Card>
      </div>
      <Card className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#FAFAF8]"><tr><th className="px-3 py-2 text-left">Monat</th><th className="px-3 py-2 text-right">Einnahmen</th><th className="px-3 py-2 text-right">Fix</th><th className="px-3 py-2 text-right">Var (Plan)</th><th className="px-3 py-2 text-right">Var (Ist)</th><th className="px-3 py-2 text-right">Rückl.</th><th className="px-3 py-2 text-right">Nicht ausg.</th><th className="px-3 py-2 text-right">Sparquote</th><th className="px-3 py-2"></th></tr></thead>
          <tbody className="divide-y divide-[#E8E4DC]">
            {months.map((m, i) => (
              <tr key={m.key} className={m.hasData ? '' : 'text-gray-300'}>
                <td className="px-3 py-2 font-medium">{m.name}</td>
                <td className="px-3 py-2 text-right">{m.hasData ? formatCurrency(m.inc) : '-'}</td>
                <td className="px-3 py-2 text-right">{m.hasData ? formatCurrency(m.fix) : '-'}</td>
                <td className="px-3 py-2 text-right">{m.hasData ? formatCurrency(m.varPlan) : '-'}</td>
                <td className="px-3 py-2 text-right">{m.hasData ? formatCurrency(m.varAct) : '-'}</td>
                <td className="px-3 py-2 text-right">{m.hasData ? formatCurrency(m.sav) : '-'}</td>
                <td className={`px-3 py-2 text-right ${m.notSpent > 0 ? 'text-emerald-600 font-medium' : ''}`}>{m.hasData ? formatCurrency(m.notSpent) : '-'}</td>
                <td className="px-3 py-2 text-right">{m.hasData ? formatPercent(m.rate) : '-'}</td>
                <td className="px-3 py-2 text-center">{m.notSpent > 0 && i < 11 && <button onClick={() => onTransfer(m.key, months[i+1].key, m.notSpent)} className="text-[#8B7355] hover:text-[#7A6349]" title="Übertragen"><ArrowRight className="w-4 h-4" /></button>}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-[#FAFAF8] font-semibold"><tr><td className="px-3 py-2">Gesamt</td><td className="px-3 py-2 text-right">{formatCurrency(ytd.inc)}</td><td className="px-3 py-2 text-right">{formatCurrency(ytd.fix)}</td><td className="px-3 py-2 text-right">-</td><td className="px-3 py-2 text-right">{formatCurrency(ytd.varAct)}</td><td className="px-3 py-2 text-right">{formatCurrency(ytd.sav)}</td><td className="px-3 py-2 text-right text-emerald-600">{formatCurrency(ytd.notSpent)}</td><td className="px-3 py-2 text-right">{formatPercent(ytd.inc > 0 ? ytd.net / ytd.inc : 0)}</td><td></td></tr></tfoot>
        </table>
      </Card>
      {ytd.notSpent > 0 && <Card className="p-5 bg-emerald-50 border-emerald-200"><div className="flex gap-3"><div className="p-2 rounded-xl bg-emerald-100"><TrendingUp className="w-5 h-5 text-emerald-600" /></div><div><h4 className="font-semibold text-emerald-800">Sparpotential</h4><p className="text-sm text-emerald-700">Du hast {formatCurrency(ytd.notSpent)} weniger ausgegeben als geplant!</p></div></div></Card>}
    </div>
  );
};

export default function App() {
  const [monthKey, setMonthKey] = useState(getMonthKey(new Date()));
  const [tab, setTab] = useState('budget');
  const [allData, setAllData] = useState({ '2026-01': janData });
  const [modal, setModal] = useState({ open: false, item: null, type: 'expense', cat: '' });
  const [rollModal, setRollModal] = useState(false);
  const [rollInput, setRollInput] = useState('');
  
  const year = monthKey.split('-')[0];
  const data = allData[monthKey] || emptyMonth;
  const totInc = data.income?.reduce((s, x) => s + x.amount, 0) || 0;
  const totFix = data.fixedCosts?.reduce((s, x) => s + x.amount, 0) || 0;
  const totVar = data.variableCosts?.reduce((s, x) => s + x.amount, 0) || 0;
  const totSav = data.savings?.reduce((s, x) => s + x.amount, 0) || 0;
  const totExp = totFix + totVar + totSav;
  const budget = totInc + (data.rollover || 0);
  const avail = budget - totExp;
  
  const prev = () => { const [y, m] = monthKey.split('-').map(Number); setMonthKey(getMonthKey(new Date(y, m - 2, 1))); };
  const next = () => { const [y, m] = monthKey.split('-').map(Number); setMonthKey(getMonthKey(new Date(y, m, 1))); };
  
  const save = (item, cat) => setAllData(p => { const curr = p[monthKey] || { ...emptyMonth }; const arr = curr[cat] || []; return { ...p, [monthKey]: { ...curr, [cat]: arr.some(x => x.id === item.id) ? arr.map(x => x.id === item.id ? item : x) : [...arr, item] } }; });
  const del = (id, cat) => { if (confirm('Löschen?')) setAllData(p => { const curr = p[monthKey] || { ...emptyMonth }; return { ...p, [monthKey]: { ...curr, [cat]: (curr[cat] || []).filter(x => x.id !== id) } }; }); };
  const updateWeekly = (catId, wk, val) => setAllData(p => { const curr = p[monthKey] || { ...emptyMonth }; const weekly = curr.weekly || {}; return { ...p, [monthKey]: { ...curr, weekly: { ...weekly, [catId]: { ...(weekly[catId] || {}), [wk]: val } } } }; });
  const saveRoll = () => { setAllData(p => ({ ...p, [monthKey]: { ...(p[monthKey] || emptyMonth), rollover: parseFloat(rollInput) || 0 } })); setRollModal(false); };
  const transfer = (from, to, amt) => { if (confirm(`${formatCurrency(amt)} übertragen?`)) setAllData(p => ({ ...p, [to]: { ...(p[to] || emptyMonth), rollover: ((p[to] || {}).rollover || 0) + amt } })); };
  
  // Übertrag in nächsten Monat
  const transferToNextMonth = (amount) => {
    const [y, m] = monthKey.split('-').map(Number);
    const nextMonthKey = getMonthKey(new Date(y, m, 1));
    if (confirm(`${amount >= 0 ? '+' : ''}${formatCurrency(amount)} in ${getMonthName(nextMonthKey)} übertragen?`)) {
      setAllData(p => ({
        ...p,
        [nextMonthKey]: { 
          ...(p[nextMonthKey] || emptyMonth), 
          rollover: ((p[nextMonthKey] || {}).rollover || 0) + amount 
        }
      }));
    }
  };
  
  // Export als CSV
  const exportCSV = () => {
    const rows = [['Kategorie', 'Name', 'Budget', 'W1', 'W2', 'W3', 'W4', 'Ausgegeben', 'Rest']];
    
    rows.push(['--- EINNAHMEN ---', '', '', '', '', '', '', '', '']);
    (data.income || []).forEach(i => rows.push(['Einnahmen', i.name, i.amount, '', '', '', '', '', '']));
    rows.push(['Rollover', 'Übertrag Vormonat', data.rollover || 0, '', '', '', '', '', '']);
    rows.push(['', 'Gesamt Einnahmen', budget, '', '', '', '', '', '']);
    
    rows.push(['--- FIXKOSTEN ---', '', '', '', '', '', '', '', '']);
    (data.fixedCosts || []).forEach(i => rows.push(['Fixkosten', i.name, i.amount, '', '', '', '', '', '']));
    rows.push(['', 'Gesamt Fixkosten', totFix, '', '', '', '', '', '']);
    
    rows.push(['--- VARIABLE KOSTEN ---', '', '', '', '', '', '', '', '']);
    (data.variableCosts || []).forEach(i => {
      const w = data.weekly?.[i.id] || {};
      const spent = (w.w1||0)+(w.w2||0)+(w.w3||0)+(w.w4||0);
      rows.push(['Variable', i.name, i.amount, w.w1||0, w.w2||0, w.w3||0, w.w4||0, spent, i.amount - spent]);
    });
    rows.push(['', 'Gesamt Variable', totVar, '', '', '', '', '', '']);
    
    rows.push(['--- RÜCKLAGEN ---', '', '', '', '', '', '', '', '']);
    (data.savings || []).forEach(i => rows.push(['Rücklagen', i.name, i.amount, '', '', '', '', `${i.saved}/${i.target}`, '']));
    rows.push(['', 'Gesamt Rücklagen', totSav, '', '', '', '', '', '']);
    
    rows.push(['--- ZUSAMMENFASSUNG ---', '', '', '', '', '', '', '', '']);
    rows.push(['', 'Gesamtbudget', budget, '', '', '', '', '', '']);
    rows.push(['', 'Gesamtausgaben', totExp, '', '', '', '', '', '']);
    rows.push(['', 'Verfügbar', avail, '', '', '', '', '', '']);
    
    const csv = rows.map(r => r.join(';')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `budget-${monthKey}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  
  // Drucken
  const printBudget = () => window.print();
  
  const dist = [{ label: 'Fixkosten', value: totFix, color: '#8B7355' }, { label: 'Variable', value: totVar, color: '#6B8E6B' }, { label: 'Rücklagen', value: totSav, color: '#5B7B9A' }, { label: 'Verfügbar', value: Math.max(0, avail), color: '#9B8B7B' }];
  const distTot = dist.reduce((s, d) => s + d.value, 0);

  return (
    <div className="min-h-screen bg-[#F5F1E8]">
      <header className="sticky top-0 z-40 bg-[#F5F1E8]/95 backdrop-blur-sm border-b border-[#E8E4DC]">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
          <h1 className="text-xl font-bold">💰 Budget</h1>
          {tab === 'budget' && <div className="flex items-center"><button onClick={prev} className="p-2 rounded-xl hover:bg-white"><ChevronLeft className="w-5 h-5" /></button><span className="px-4 font-medium min-w-[180px] text-center">{getMonthName(monthKey)}</span><button onClick={next} className="p-2 rounded-xl hover:bg-white"><ChevronRight className="w-5 h-5" /></button></div>}
          {tab === 'ytd' && <span className="font-medium">Jahresübersicht {year}</span>}
          <div className="flex gap-2">
            <button onClick={() => setTab('budget')} className={`px-4 py-2 text-sm font-medium rounded-xl ${tab === 'budget' ? 'bg-[#8B7355] text-white' : 'bg-[#F5F1E8] border border-[#E8E4DC]'}`}>Monat</button>
            <button onClick={() => setTab('ytd')} className={`px-4 py-2 text-sm font-medium rounded-xl flex items-center gap-1 ${tab === 'ytd' ? 'bg-[#8B7355] text-white' : 'bg-[#F5F1E8] border border-[#E8E4DC]'}`}><Calendar className="w-4 h-4" />Jahr</button>
            <button onClick={exportCSV} className="p-2 rounded-xl bg-[#F5F1E8] border border-[#E8E4DC] hover:bg-[#E8E4DC]" title="Als CSV exportieren"><Download className="w-4 h-4" /></button>
            <button onClick={printBudget} className="p-2 rounded-xl bg-[#F5F1E8] border border-[#E8E4DC] hover:bg-[#E8E4DC] print:hidden" title="Drucken"><Printer className="w-4 h-4" /></button>
          </div>
        </div>
      </header>
      
      <main className="max-w-5xl mx-auto px-4 py-6">
        {tab === 'budget' ? (
          <div className="space-y-6">
            {/* Dashboard Cards - bessere Farbabgrenzung */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-5 bg-white border-l-4 border-l-[#2E7D32]"><p className="text-sm text-[#6B6B6B]">Einnahmen</p><p className="text-2xl font-bold text-[#1A1A1A]">{formatCurrency(budget)}</p>{(data.rollover || 0) !== 0 && <p className={`text-xs mt-1 ${data.rollover > 0 ? 'text-emerald-600' : 'text-red-600'}`}>{data.rollover > 0 ? '+' : ''}{formatCurrency(data.rollover)} Übertrag</p>}</Card>
              <Card className="p-5 bg-white border-l-4 border-l-[#8B7355]"><p className="text-sm text-[#6B6B6B]">Ausgaben</p><p className="text-2xl font-bold text-[#1A1A1A]">{formatCurrency(totExp)}</p></Card>
              <Card className="p-5 bg-white border-l-4 border-l-[#5B7B9A]"><p className="text-sm text-[#6B6B6B]">Verfügbar</p><p className={`text-2xl font-bold ${avail < 0 ? 'text-red-600' : 'text-emerald-600'}`}>{avail >= 0 ? '+' : ''}{formatCurrency(avail)}</p></Card>
              <Card className="p-5 bg-white border-l-4 border-l-[#6B6B6B]"><p className="text-sm text-[#6B6B6B]">Sparquote</p><p className="text-2xl font-bold text-[#1A1A1A]">{formatPercent(budget > 0 ? Math.max(0, avail / budget) : 0)}</p></Card>
            </div>
            
            {/* Monatsabschluss - Übertrag in nächsten Monat (OBEN) */}
            <Card className="p-4 bg-[#2C2C2C] text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Verbleibendes Budget</p>
                  <p className={`text-2xl font-bold ${avail >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>{avail >= 0 ? '+' : ''}{formatCurrency(avail)}</p>
                </div>
                {avail !== 0 && (
                  <button 
                    onClick={() => transferToNextMonth(avail)} 
                    className={`py-2 px-4 rounded-xl font-medium text-sm transition-colors ${avail >= 0 ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'}`}
                  >
                    → Übertrag {getShortMonthNext(monthKey)}
                  </button>
                )}
              </div>
            </Card>
            
            {/* Rollover Anzeige vom Vormonat */}
            {(data.rollover || 0) !== 0 && (
              <Card className={`p-4 flex items-center justify-between ${data.rollover > 0 ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${data.rollover > 0 ? 'bg-emerald-100' : 'bg-red-100'}`}>
                    {data.rollover > 0 ? <TrendingUp className="w-4 h-4 text-emerald-600" /> : <TrendingDown className="w-4 h-4 text-red-600" />}
                  </div>
                  <span className={data.rollover > 0 ? 'text-emerald-800' : 'text-red-800'}>
                    Übertrag vom Vormonat: <strong>{data.rollover > 0 ? '+' : ''}{formatCurrency(data.rollover)}</strong>
                  </span>
                </div>
                <button onClick={() => { setRollInput((data.rollover || 0).toString()); setRollModal(true); }} className="text-sm text-[#8B7355] font-medium hover:underline">Bearbeiten</button>
              </Card>
            )}
            
            {/* Einnahmen Section */}
            <Section title="Einnahmen" total={totInc} icon={TrendingUp} color="#2E7D32" onAdd={() => setModal({ open: true, item: null, type: 'income', cat: 'income' })}>
              {(data.income || []).map(i => <Item key={i.id} item={i} type="income" total={totInc} onEdit={x => setModal({ open: true, item: x, type: 'income', cat: 'income' })} onDelete={id => del(id, 'income')} />)}
              {/* Rollover als Teil der Einnahmen anzeigen */}
              {(data.rollover || 0) !== 0 && (
                <div className={`flex items-center justify-between py-3 px-5 ${data.rollover > 0 ? 'bg-emerald-50' : 'bg-red-50'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-xl ${data.rollover > 0 ? 'bg-emerald-100' : 'bg-red-100'}`}>
                      {data.rollover > 0 ? <TrendingUp className="w-4 h-4 text-emerald-600" /> : <TrendingDown className="w-4 h-4 text-red-600" />}
                    </div>
                    <span className={`font-medium ${data.rollover > 0 ? 'text-emerald-700' : 'text-red-700'}`}>Übertrag Vormonat</span>
                  </div>
                  <span className={`font-semibold ${data.rollover > 0 ? 'text-emerald-600' : 'text-red-600'}`}>{data.rollover > 0 ? '+' : ''}{formatCurrency(data.rollover)}</span>
                </div>
              )}
            </Section>
            
            {/* Fixkosten Section */}
            <Section title="Fixkosten" total={totFix} pct={budget > 0 ? totFix / budget : 0} icon={Home} color="#8B7355" onAdd={() => setModal({ open: true, item: null, type: 'expense', cat: 'fixedCosts' })}>
              {(data.fixedCosts || []).map(i => <Item key={i.id} item={i} total={totFix} onEdit={x => setModal({ open: true, item: x, type: 'expense', cat: 'fixedCosts' })} onDelete={id => del(id, 'fixedCosts')} />)}
            </Section>
            
            {/* Variable Kosten Section */}
            <Section title="Variable Kosten" total={totVar} pct={budget > 0 ? totVar / budget : 0} icon={ShoppingCart} color="#6B8E6B" onAdd={() => setModal({ open: true, item: null, type: 'expense', cat: 'variableCosts' })}>
              {(data.variableCosts || []).map(i => <VariableItem key={i.id} item={i} total={totVar} weekly={data.weekly?.[i.id]} onEdit={x => setModal({ open: true, item: x, type: 'expense', cat: 'variableCosts' })} onDelete={id => del(id, 'variableCosts')} onUpdateWeekly={updateWeekly} />)}
            </Section>
            
            {/* Rücklagen Section */}
            <Section title="Rücklagen" total={totSav} pct={budget > 0 ? totSav / budget : 0} icon={PiggyBank} color="#5B7B9A" onAdd={() => setModal({ open: true, item: null, type: 'savings', cat: 'savings' })}>
              {(data.savings || []).map(i => <Item key={i.id} item={i} type="savings" total={0} onEdit={x => setModal({ open: true, item: x, type: 'savings', cat: 'savings' })} onDelete={id => del(id, 'savings')} />)}
            </Section>
            
            {/* Verteilung Chart */}
            <Card className="p-5 bg-[#FAFAF8]"><h3 className="font-semibold mb-4 text-[#1A1A1A]">Verteilung</h3><div className="space-y-3">{dist.map((d, i) => <div key={i}><div className="flex justify-between text-sm mb-1"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ background: d.color }} /><span className="text-[#1A1A1A]">{d.label}</span></div><div className="flex gap-4"><span className="text-[#6B6B6B]">{formatPercent(distTot > 0 ? d.value / distTot : 0)}</span><span className="font-semibold text-[#1A1A1A] w-24 text-right">{formatCurrency(d.value)}</span></div></div><div className="h-3 bg-[#E8E4DC] rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${distTot > 0 ? (d.value / distTot) * 100 : 0}%`, background: d.color }} /></div></div>)}</div></Card>
          </div>
        ) : (
          <YTDView allData={allData} year={year} onTransfer={transfer} />
        )}
      </main>
      
      <EditModal open={modal.open} item={modal.item} type={modal.type} onClose={() => setModal({ open: false, item: null, type: 'expense', cat: '' })} onSave={item => save(item, modal.cat)} />
      
      <Modal open={rollModal} onClose={() => setRollModal(false)} title="Rollover">
        <div style={{ padding: 20 }}><label style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Übertrag (€)</label><input type="number" value={rollInput} onChange={e => setRollInput(e.target.value)} style={{ width: '100%', padding: 12, background: '#F5F1E8', border: '1px solid #E8E4DC', borderRadius: 12, fontSize: 16, boxSizing: 'border-box' }} /></div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, padding: '16px 20px', borderTop: '1px solid #E8E4DC', background: '#FAFAF8', borderRadius: '0 0 16px 16px' }}>
          <button onClick={() => setRollModal(false)} style={{ padding: '12px 20px', fontSize: 14, fontWeight: 500, borderRadius: 12, background: '#F5F1E8', border: '1px solid #E8E4DC', cursor: 'pointer' }}>Abbrechen</button>
          <button onClick={saveRoll} style={{ padding: '12px 20px', fontSize: 14, fontWeight: 500, borderRadius: 12, background: '#8B7355', color: 'white', border: 'none', cursor: 'pointer' }}>Speichern</button>
        </div>
      </Modal>
    </div>
  );
}
