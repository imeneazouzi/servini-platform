import './add.css'
import NavBarp from '../navbar-profile/navbarprof'
import { useState } from 'react'
import Select from 'react-select'

const options = [
  { value: 'Gardener', label: 'Gardener' },
  { value: 'Babysitter', label: 'Babysitter' },
  { value: 'Mechanic', label: 'Mechanic' },
  { value: 'Plumber', label: 'Plumber' },
]

const Ads = () => {
  const [price, setprice] = useState()
  if (!isNaN(price)) {
    console.log('waaa')
  }

  return (
    <div>
      <NavBarp />
      <div className="boxx1">
        <h1 className="titlee">create your ads:</h1>
        <textarea
          className="tarea1"
          id=""
          placeholder="propose a title"
          cols="30"
          rows="10"
        ></textarea>
        <textarea
          className="tarea2"
          id=""
          placeholder="propose a description for your ads"
          cols="30"
          rows="10"
        ></textarea>
        <br />
        <label className="suub-title">Your location</label>

        <select className="seel" onClick={e => setSelects(e.target.value)}>
          <option value="" disabled selected hidden>
            Choose your location
          </option>
          <option value="Ariana">Ariana</option>
          <option value="Béja">Béja</option>
          <option value="Ben Arous">Ben Arous</option>
          <option value="Bizerte">Bizerte</option>
          <option value="Gabès">Gabès</option>
          <option value="Jendouba">Jendouba</option>
          <option value="Kairouan">Kairouan</option>
          <option value="Kasserine">Kasserine</option>
          <option value="Kébili">Kébili</option>
          <option value="Béja">Béja</option>
          <option value="Le Kef">Le Kef</option>
          <option value="La Manouba">La Manouba</option>
          <option value="Médenine">Médenine</option>
          <option value="Monastir">Monastir</option>
          <option value="Nabeul">Nabeul</option>
          <option value="Ariana">Ariana</option>
          <option value="Sfax">Sfax</option>
          <option value="Sidi Bouzid">Sidi Bouzid</option>
          <option value="Siliana">Siliana</option>
          <option value="Sousse">Sousse</option>
          <option value="Tataouine">Tataouine</option>
          <option value="Tozeur">Tozeur</option>
          <option value="Tunis">Tunis</option>
          <option value="Zaghouan">Zaghouan</option>
        </select>
        <br />
        <div className="boox4">
          <label className="suub-title1">Service category</label>

          <Select
            options={options}
            placeholder={'Choose your services'}
            className="seel-ect"
          />
        </div>
        <textarea
          className="tarea3"
          onChange={() => {
            setprice(e.target.value)
          }}
          id=""
          placeholder="propose your price"
          cols="30"
          rows="10"
        ></textarea>
        <div class="file-inpuut">
          <input type="file" id="file" class="file"></input>
          <label for="file">Select an image 📥</label>
        </div>
      </div>
    </div>
  )
}
export default Ads
