import SidebarAdmin from '../dashboard/SidebarAdmin'
import NavbarAdmin from '../dashboard/NavbarAdmin'
import Datatable from './Datatable'

export const ListUser = () => {
  return (
    <div className="list">
      <SidebarAdmin />
      <div className="listContainer">
        <NavbarAdmin />
        <Datatable />
      </div>
    </div>
  )
}
