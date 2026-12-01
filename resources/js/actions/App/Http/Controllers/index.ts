import Auth from './Auth'
import Dashboard from './Dashboard'
import Pos from './Pos'
import Shifts from './Shifts'
import Catalog from './Catalog'
import Promotions from './Promotions'
import Inventory from './Inventory'
import Loyalty from './Loyalty'
import Procurement from './Procurement'
import Finance from './Finance'
import Reports from './Reports'
import Users from './Users'
import Audit from './Audit'
import Settings from './Settings'
import System from './System'
const Controllers = {
    Auth: Object.assign(Auth, Auth),
Dashboard: Object.assign(Dashboard, Dashboard),
Pos: Object.assign(Pos, Pos),
Shifts: Object.assign(Shifts, Shifts),
Catalog: Object.assign(Catalog, Catalog),
Promotions: Object.assign(Promotions, Promotions),
Inventory: Object.assign(Inventory, Inventory),
Loyalty: Object.assign(Loyalty, Loyalty),
Procurement: Object.assign(Procurement, Procurement),
Finance: Object.assign(Finance, Finance),
Reports: Object.assign(Reports, Reports),
Users: Object.assign(Users, Users),
Audit: Object.assign(Audit, Audit),
Settings: Object.assign(Settings, Settings),
System: Object.assign(System, System),
}

export default Controllers