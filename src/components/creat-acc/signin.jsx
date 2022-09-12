import './signin.css'
import Select from 'react-select'
import { Navigate } from 'react-router-dom'
import { useState, useEffect, useMemo } from 'react'
import { Formiz, useForm, FormizStep, useField } from '@formiz/core'
import { isRequired, isEmail, isNumber } from '@formiz/validations'
import { useCreateUser } from 'services/auth'

const required = {
  rule: isRequired(),
  message: 'This field is required',
}

const email = {
  rule: isEmail(),
  message: 'This field must be a valid email',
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

function FirstStep() {
  return (
    <FormizStep label="First step" name="firstStep">
      <TextInput name="name" placeholder="name" validations={[required]} />
      <TextInput
        name="familyname"
        placeholder="family-name"
        validations={[required]}
      />
      <TextInput
        name="email"
        type="email"
        placeholder="email-adress"
        validations={[required, email]}
      />
      <TextInput
        name="password"
        type="password"
        placeholder="password"
        validations={[required]}
      />

      <SelectInput
        label="Your services"
        name="services"
        placeholder="Choose your services"
        validations={[required]}
        options={options}
      />

      <label
        htmlFor="services"
        className="sub-title"
        placeholder="choose your services"
      >
        Your contacts:{' '}
      </label>
      <TextInput
        name="number"
        type="text"
        placeholder="number"
        validations={[required, number]}
      />
      <TextInput
        name="f-link"
        type="text"
        placeholder="facebook link"
        validations={[]}
      />
    </FormizStep>
  )
}

function SecondStep() {
  return (
    <FormizStep label="Second step" name="secondStep">
      <label className="sub-title">Your location</label>
      <br />

      <LocationInput name="location" validations={[required]} />
      <br />
      <TextareaInput placeholder="Description" name="bio" />
      <br />
      <FileInput name="image" placeholder="image" validations={[required]} />
    </FormizStep>
  )
}
const Signin = () => {
  const form = useForm()
  const { signup, loading, error } = useCreateUser()

  console.log('error', error)

  const onSubmit = data => {
    console.log(data)
    signup(data)
  }

  return (
    <div className="sign">
      <Formiz connect={form} onValidSubmit={onSubmit}>
        <form noValidate className="back" onSubmit={form.submitStep}>
          <h1 className="title">create your account:</h1>
          <FirstStep />
          <SecondStep />
          {error && (
            <p
              style={{
                color: 'red',
              }}
            >
              {error}
            </p>
          )}
          {form.currentStep?.name === 'firstStep' && (
            <button className="next-button" disabled={loading}>
              NEXT &gt; &gt;
            </button>
          )}
          {form.currentStep?.name === 'secondStep' && (
            <>
              <button
                className="next-button"
                disabled={loading}
                onClick={() => {
                  form.prevStep()
                }}
              >
                RETURN &lt; &lt;
              </button>

              <button className="next-button" disabled={loading}>
                SIGNIN
              </button>
            </>
          )}
        </form>
      </Formiz>
    </div>
  )
}
export default Signin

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
      <div class="file-input">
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
