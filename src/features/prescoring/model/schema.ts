import * as yup from 'yup';

const eighteenYearsAgo = () => {
  const d = new Date();
  d.setFullYear(d.getFullYear() - 18);
  return d;
};

export const prescoringSchema = yup
  .object({
    firstName: yup
      .string()
      .required('Введите имя')
      .matches(/^[A-Za-z]+$/, 'Только латиница'),
    lastName: yup
      .string()
      .required('Введите фамилию')
      .matches(/^[A-Za-z]+$/, 'Только латиница'),
    middleName: yup
      .string()
      .matches(/^[A-Za-z]*$/, 'Только латиница')
      .optional(),
    email: yup
      .string()
      .required('Введите email')
      .email('Некорректный email'),
    birthdate: yup
      .string()
      .required('Введите дату рождения')
      .matches(/^\d{4}-\d{2}-\d{2}$/, 'Некорректная дата')
      .test('age', 'Вам должно быть не менее 18 лет', (value) => {
        if (!value) return false;
        const date = new Date(value);
        return date <= eighteenYearsAgo();
      }),
    passportSeries: yup
      .string()
      .required('Введите серию')
      .matches(/^\d{4}$/, 'Ровно 4 цифры'),
    passportNumber: yup
      .string()
      .required('Введите номер')
      .matches(/^\d{6}$/, 'Ровно 6 цифр'),
    amount: yup
      .number()
      .required('Введите сумму')
      .min(150000, 'Минимум 150 000')
      .max(600000, 'Максимум 600 000'),
    term: yup.number().oneOf([6, 12, 18, 24]).required(),
  })
  .required();