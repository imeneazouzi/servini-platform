import './add.css'
import NavBarp from '../navbar-profile/navbarprof'
import Select from 'react-select'
import { useState, useEffect, useMemo } from 'react'
import { Formiz, useForm, useField } from '@formiz/core'
import { isRequired, isEmail, isNumber } from '@formiz/validations'
import { useCreateAds } from 'services/auth'


const required = {
  
  rule: isRequired(),
  message: 'This field is required',
}

const number = {
  rule: isNumber(),
  message: 'This field must be a number',
}

const colourStyle = {
  control: styles => ({ ...styles, backgroundColor: 'white' }),
  option: (styles, { isDisabled }) => {
    return {
      ...styles,
      backgroundColor: isDisabled ? 'red' : '#DCDCDC',
      color: '#3c3a3a',
      cursor: isDisabled ? 'not-allowed' : 'default',
    }
  },
}

const options = [
  { value: 'Gardener', label: 'Gardener' },
  { value: 'Babysitter', label: 'Babysitter' },
  { value: 'Mechanic', label: 'Mechanic' },
  { value: 'Plumber', label: 'Plumber' },
]

const Ads = () => {
  
  const form = useForm()

  const { loading, error, create } = useCreateAds()

  console.log({ error })
  const onSubmit = data => {
    console.log(data)
    create(data)
  }

  return (
    <div>
      <div className="boxx1">
        <Formiz connect={form} onValidSubmit={onSubmit}>
          <form noValidate className="back" onSubmit={form.submit}>
            <h1 className="titlee">create your ads:</h1>
            <h1 className="suub-title">Title of ad:</h1>
            <TextInput
              placeholder="propose a title"
              name="label"
              validations={[required]} 
            />
            <h1 className="suub-title">Description of ad:</h1>
            <div className='box55'>
              <TextareaInput
              placeholder="propose a description for your ads"
              name="description"
              validations={[required]}
               />
            </div>
            
            <br />

            <label className="suub-title">Your location:</label>
            <br />
            <div className="fixi1">
              <LocationInput  className="choosebox" name="country"  validations={[required]}/>
            </div>
            <br />
            <div className="boox4">
              <div className="fixi">
              <SelectInput
              
                label="Service category"
                name="category"
                placeholder="Choose your services"
                validations={[required]}
                options={options}
              />
              </div>
            </div>
            <h1 className="suub-title">Your price:</h1>
            <TextInput
              placeholder="propose your price"
              name="price"
              validations={[required, number]}
            />

            <FileInput
              name="file"
              placeholder="Select an image 📥"
              validations={[required]}
            />
            {error && (
              <p
                style={{
                  color: 'red',
                }}
              >
                {/* {error} */}
              </p>
            )}
            <button className="next-button" disabled={loading}>
              SIGNIN
            </button>
          </form>
        </Formiz>
      </div>
    </div>
  )
}
export default Ads

function TextareaInput(props) {
  const { errorMessage, isValid, setValue, value, id, isSubmitted } =
    useField(props)
  const error = useMemo(() => !isValid && isSubmitted, [isValid, isSubmitted])
  return (
    <>
      <textarea
        id={id}
        placeholder={props.placeholder}
        name={props.name}
        className="text-area"
        cols="30"
        rows="10"
        value={value ?? ''}
        onChange={e => setValue(e.target.value)}
      ></textarea>
      <p>{error ? errorMessage : null}</p>
    </>
  )
}

function FileInput(props) {
  const { errorMessage, isValid, setValue, value, id, isSubmitted } =
    useField(props)
  const error = useMemo(() => !isValid && isSubmitted, [isValid, isSubmitted])
  return (
    <>
      <div className="file-input">
        <label for="file">
          Select an image 📥
          <input
            name={props.name}
            type="file"
            id="file"
            className="file"
            value={value?.filename ?? ''}
            onChange={e => {
              setValue(e.target.files?.[0])
            }}
          ></input>
        </label>
      </div>
      <p>{error ? errorMessage : null}</p>
    </>
  )
}

function TextInput(props) {
  const { errorMessage, isValid, setValue, value, id, isSubmitted } =
    useField(props)
  const error = useMemo(() => !isValid && isSubmitted, [isValid, isSubmitted])
  return (
    <>
      <input
        id={id}
        className="form-field"
        type={props.type ? props.type : 'text'}
        placeholder={props.placeholder}
        name={props.name}
        value={value ?? ''}
        onChange={e => setValue(e.target.value)}
      />
      <p>{error ? errorMessage : null}</p>
    </>
  )
}

function LocationInput(props) {
  const { errorMessage, isValid, setValue, value, id, isSubmitted } =
    useField(props)
  const error = useMemo(() => !isValid && isSubmitted, [isValid, isSubmitted])

  return (
    <>
      <select className="sel" onClick={e => setValue(e.target.value)}>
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
      <p>{error ? errorMessage : null}</p>
    </>
  )
}

function SelectInput(props) {
  const { errorMessage, isValid, setValue, value, id, isSubmitted } =
    useField(props)
  const error = useMemo(() => !isValid && isSubmitted, [isValid, isSubmitted])
  const required = useMemo(
    () =>
      props.validations?.some(v => v.message === 'Ce champ est obligatoire'),
    [props.validations]
  )

  return (
    <>
      <label htmlFor={id} className="sub-title">
        {props.label}:{' '}
      </label>
      <br />

      <Select
        id={id}
        isMulti
        options={props.options}
        placeholder={props.placeholder}
        styles={colourStyle}
        value={
          props.options
            ? props.options?.filter(v => v.value === value)
            : value ?? []
        }
        className="sel-ect"
        onChange={e => {
          console.log(e)
          setValue(e.map(v => (v.value ? v.value : v)))
        }}
        aria-invalid={error}
        aria-required={!!required}
        name={props.name}
      />
      <p>{error ? errorMessage : null}</p>
    </>
  )
}
