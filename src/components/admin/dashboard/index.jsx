import SidebarAdmin from './SidebarAdmin'
import NavbarAdmin from './NavbarAdmin'
import Widget from './Widget'
import Chart from './Chart'

export const Dashboard = () => {
  return (
    <>
      <div className="Home">
        <SidebarAdmin />
        <div className="homeContainer">
          <NavbarAdmin />
          <div className="widgets">
            <Widget type="user" />
            <Widget type="ads" />
            <Widget type="comment" />
            <Widget type="occupation" />
          </div>
          {/* <div className='listContainer'>
                        <div className='listTitle'>Lates occupation</div>
                        <Occupation/>
                    </div> */}
          <div className="charts">
            <Chart />
          </div>
        </div>
      </div>
    </>
  )
}
