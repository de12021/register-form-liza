import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import Input from "./Input"
import "react-toastify/dist/ReactToastify.css"

function RegisterForm() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm()

  const pass = watch("password")

  const onSubmit = (data) => {
    console.log(data)
    toast.success("Успешная регистрация!")
    reset()
  }

  return (
    <div className="form">
      <h2 className="form__title">Регистрация</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        <Input
          label="Имя"
          reg={register("name", {
            required: "Введите имя"
          })}
          error={errors.name?.message}
        />

        <Input
          label="Email"
          reg={register("email", {
            required: "Введите email",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Неверный email"
            }
          })}
          error={errors.email?.message}
        />

        <Input
          label="Пароль"
          type="password"
          reg={register("password", {
            required: "Введите пароль",
            minLength: {
              value: 6,
              message: "Минимум 6 символов"
            }
          })}
          error={errors.password?.message}
        />

        <Input
          label="Подтвердите пароль"
          type="password"
          reg={register("confirm", {
            required: "Подтвердите пароль",
            validate: (val) =>
              val === pass || "Пароли не совпадают"
          })}
          error={errors.confirm?.message}
        />

        <button className="form__btn" type="submit">
          Зарегистрироваться
        </button>

      </form>
    </div>
  )
}

export default RegisterForm