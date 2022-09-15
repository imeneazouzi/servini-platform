import SidebarAdmin from '../dashboard/SidebarAdmin'
import NavbarAdmin from '../dashboard/NavbarAdmin'
import Comment from './Comment'

export const Comments = () => {
  return (
    <>
      <div className="Home">
        <SidebarAdmin />
        <div className="homeContainer">
          <NavbarAdmin />
          <div className="charts">
            <Comment />
          </div>
        </div>
      </div>
    </>
  )
}
