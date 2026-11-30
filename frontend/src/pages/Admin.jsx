/** Responsive administrator console for metrics, destination content and user roles. */
import { Activity, Database, MapPinned, Pencil, Plus, RefreshCw, ShieldCheck, Trash2, Users } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { adminService } from '../services/adminService';
import { useAuth } from '../context/AuthContext';

const emptyForm = { name: '', state: '', tagline: '', description: '', image: '', categories: '', bestTime: '', durationNeeded: '', estimatedCost: '', status: 'Draft', showOnHomepage: false };

export default function Admin() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [places, setPlaces] = useState([]);
  const [users, setUsers] = useState([]);
  const [health, setHealth] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    setBusy(true); setError('');
    try {
      const [nextStats, nextPlaces, nextUsers, nextHealth] = await Promise.all([adminService.stats(), adminService.destinations(), adminService.users(), adminService.health()]);
      setStats(nextStats); setPlaces(nextPlaces); setUsers(nextUsers); setHealth(nextHealth);
    } catch (requestError) { setError(requestError.message); }
    finally { setBusy(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  const filteredPlaces = useMemo(() => places.filter((place) => `${place.name} ${place.state}`.toLowerCase().includes(search.toLowerCase())), [places, search]);

  function beginEdit(place) {
    setEditing(place._id);
    setForm({ name: place.name || '', state: place.state || '', tagline: place.tagline || '', description: place.description || '', image: place.images?.[0] || '', categories: (place.categories || []).join(', '), bestTime: place.bestTime || '', durationNeeded: place.durationNeeded || '', estimatedCost: place.estimatedCost || '', status: place.status || 'Draft', showOnHomepage: Boolean(place.showOnHomepage) });
    document.getElementById('destination-editor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetForm() { setEditing(null); setForm(emptyForm); }

  async function saveDestination(event) {
    event.preventDefault(); setError(''); setMessage('');
    const payload = { ...form, images: form.image ? [form.image] : [], categories: form.categories.split(',').map((item) => item.trim()).filter(Boolean) };
    delete payload.image;
    try {
      if (editing) await adminService.updateDestination(editing, payload);
      else await adminService.createDestination(payload);
      setMessage(editing ? 'Destination updated.' : 'Destination created.'); resetForm(); await load();
    } catch (requestError) { setError(requestError.message); }
  }

  async function togglePublish(place) {
    try { await adminService.updateDestination(place._id, { status: place.status === 'Published' ? 'Draft' : 'Published' }); setMessage(`${place.name} status updated.`); await load(); }
    catch (requestError) { setError(requestError.message); }
  }

  async function removePlace(place) {
    if (!window.confirm(`Delete ${place.name}? This cannot be undone.`)) return;
    try { await adminService.deleteDestination(place._id); setMessage(`${place.name} deleted.`); await load(); }
    catch (requestError) { setError(requestError.message); }
  }

  async function toggleRole(account) {
    if (!window.confirm(`${account.isAdmin ? 'Remove administrator access from' : 'Make administrator'} ${account.name}?`)) return;
    try { await adminService.toggleRole(account._id); await load(); }
    catch (requestError) { setError(requestError.message); }
  }

  async function removeUser(account) {
    if (!window.confirm(`Permanently delete ${account.name}'s account?`)) return;
    try { await adminService.deleteUser(account._id); await load(); }
    catch (requestError) { setError(requestError.message); }
  }

  return <div className="page admin-page">
    <div className="admin-heading"><div><p className="eyebrow">Protected workspace</p><h1>Admin console</h1><p>Signed in as {user.name}. Manage live database content and access.</p></div><button className="button button--secondary" onClick={load} disabled={busy}><RefreshCw size={17} /> Refresh</button></div>
    <nav className="admin-tabs" aria-label="Admin sections">{[['overview', Activity, 'Overview'], ['destinations', MapPinned, 'Destinations'], ['users', Users, 'Users'], ['system', Database, 'System']].map(([value, Icon, label]) => <button key={value} className={tab === value ? 'is-active' : ''} onClick={() => setTab(value)}><Icon size={17} />{label}</button>)}</nav>
    {error && <div className="form-error" role="alert">{error}</div>}{message && <div className="notice" role="status">{message}</div>}
    {busy && !stats ? <div className="page-loading">Loading admin data…</div> : null}

    {tab === 'overview' && stats && <><section className="admin-metrics">{[[Users, 'Users', stats.users], [MapPinned, 'Destinations', stats.places], [ShieldCheck, 'Published', stats.publishedPlaces], [Activity, 'Saved trips', stats.trips]].map(([Icon, label, value]) => <article className="glass admin-metric" key={label}><Icon /><span>{label}</span><strong>{value ?? 0}</strong></article>)}</section><section className="glass admin-panel"><h2>Content snapshot</h2><div className="admin-summary"><p><strong>{stats.publishedPlaces}</strong> published destinations</p><p><strong>{stats.draftPlaces}</strong> draft destinations</p><p><strong>{stats.blogs}</strong> blog entries</p><p><strong>{stats.states}</strong> state entries</p></div></section></>}

    {tab === 'destinations' && <section className="admin-workspace"><div className="glass admin-panel"><div className="admin-panel__heading"><div><h2>Destinations</h2><p>{places.length} records in MongoDB</p></div><input aria-label="Search destinations" placeholder="Search name or state" value={search} onChange={(event) => setSearch(event.target.value)} /></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Destination</th><th>Status</th><th>Homepage</th><th>Actions</th></tr></thead><tbody>{filteredPlaces.map((place) => <tr key={place._id}><td><strong>{place.name}</strong><small>{place.state}</small></td><td><button className={`status-pill status-pill--${place.status.toLowerCase()}`} onClick={() => togglePublish(place)}>{place.status}</button></td><td>{place.showOnHomepage ? 'Yes' : 'No'}</td><td><div className="table-actions"><button className="icon-button" onClick={() => beginEdit(place)} aria-label={`Edit ${place.name}`}><Pencil size={16} /></button><button className="icon-button danger-button" onClick={() => removePlace(place)} aria-label={`Delete ${place.name}`}><Trash2 size={16} /></button></div></td></tr>)}</tbody></table></div></div>
      <form id="destination-editor" className="glass admin-panel admin-editor" onSubmit={saveDestination}><div className="admin-panel__heading"><div><p className="eyebrow">{editing ? 'Editing record' : 'New record'}</p><h2>{editing ? 'Update destination' : 'Add destination'}</h2></div>{editing && <button type="button" className="text-button" onClick={resetForm}>Cancel</button>}</div><div className="form-grid"><label><span>Name</span><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label><label><span>State</span><input required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} /></label><label><span>Tagline</span><input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} /></label><label><span>Image URL</span><input type="url" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} /></label><label><span>Categories (comma separated)</span><input value={form.categories} onChange={(e) => setForm({ ...form, categories: e.target.value })} /></label><label><span>Best time</span><input value={form.bestTime} onChange={(e) => setForm({ ...form, bestTime: e.target.value })} /></label><label><span>Suggested duration</span><input value={form.durationNeeded} onChange={(e) => setForm({ ...form, durationNeeded: e.target.value })} /></label><label><span>Estimated cost</span><input value={form.estimatedCost} onChange={(e) => setForm({ ...form, estimatedCost: e.target.value })} /></label><label><span>Status</span><select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}><option>Draft</option><option>Published</option></select></label><label className="checkbox-label"><input type="checkbox" checked={form.showOnHomepage} onChange={(e) => setForm({ ...form, showOnHomepage: e.target.checked })} /><span>Show on homepage</span></label></div><label><span>Description</span><textarea rows="5" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label><button className="button" type="submit"><Plus size={17} />{editing ? 'Save changes' : 'Create destination'}</button></form></section>}

      {tab === 'users' && <section className="glass admin-panel"><div className="admin-panel__heading"><div><h2>User access</h2><p>Promote users carefully. Your own role cannot be changed here.</p></div></div><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>User</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead><tbody>{users.map((account) => <tr key={account._id}><td><strong>{account.name}</strong><small>{account.email}</small></td><td>{account.isAdmin ? 'Administrator' : 'Traveller'}</td><td>{new Date(account.createdAt).toLocaleDateString()}</td><td>{account._id === (user.id || user._id) ? <span className="fine-print">Current account</span> : <div className="table-actions"><button className="text-button" onClick={() => toggleRole(account)}>{account.isAdmin ? 'Demote' : 'Promote'}</button><button className="icon-button danger-button" onClick={() => removeUser(account)} aria-label={`Delete ${account.name}`}><Trash2 size={16} /></button></div>}</td></tr>)}</tbody></table></div></section>}

    {tab === 'system' && <section className="admin-metrics"><article className="glass admin-panel"><Database /><h2>MongoDB content</h2><p>{places.length} destination records are available to the admin API.</p></article><article className="glass admin-panel"><Activity /><h2>Backend API</h2><p>{health?.status === 'ok' ? `Online · version ${health.version}` : 'Status unavailable'}</p></article><article className="glass admin-panel"><ShieldCheck /><h2>Access control</h2><p>Admin routes require a valid JWT and an administrator role.</p></article></section>}
  </div>;
}
