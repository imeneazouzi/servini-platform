import SidebarAdmin from '../dashboard/SidebarAdmin'
import NavbarAdmin from '../dashboard/NavbarAdmin'
import DataTableOccup from './DataTableOccup'

export const OccupationsUser = () => {
  return (
    <div className="list">
      <SidebarAdmin />
      <div className="listContainer">
        <NavbarAdmin />
        <DataTableOccup />
      </div>
    </div>
  )
}
