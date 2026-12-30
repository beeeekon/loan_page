import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  AmountField,
  prescoringSchema,
  type PrescoringFormValues,
} from '../../../features/prescoring';
import { Input, Label, Loader, Select } from '../../../shared/ui';
import { api } from '../../../shared/api/client';
import type {
  LoanOfferDto,
  LoanStatementRequestDto,
} from '../../../entities/loan';
import './PrescoringForm.scss';

export const PrescoringForm = () => {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [offers, setOffers] = useState<LoanOfferDto[] | null>(null);

  const methods = useForm<PrescoringFormValues>({
    resolver: yupResolver(prescoringSchema),
    mode: 'onChange',
    defaultValues: {
      term: 6,
      amount: 150000,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    watch,
  } = methods;

  const values = watch();

  const onSubmit = async (data: PrescoringFormValues) => {
    setSubmitError(null);

    try {
      const payload: LoanStatementRequestDto = {
        amount: data.amount,
        term: data.term,
        firstName: data.firstName,
        lastName: data.lastName,
        middleName: data.middleName || undefined,
        email: data.email,
        birthdate: data.birthdate,
        passportSeries: data.passportSeries,
        passportNumber: data.passportNumber,
      };

      const result = await api.post<LoanOfferDto[]>('/deal/statement', payload);
      setOffers(result);
      console.log('Offers:', result);
    } catch (e) {
      setSubmitError(
        e instanceof Error ? e.message : 'Не удалось отправить форму'
      );
    }
  };

  return (
    <FormProvider {...methods}>
      <form
        className="prescoring-form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <div className="prescoring-form__header">
          <h2 className="prescoring-form__title">Customize your card</h2>
          <span className="prescoring-form__step">Step 1 of 5</span>
        </div>

        <div className="prescoring-form__top">
          <div className="prescoring-form__amount">
            <AmountField />
          </div>

          <div className="prescoring-form__chosen">
            <h3 className="prescoring-form__chosen-title">
              You have chosen the amount
            </h3>
            <div className="prescoring-form__chosen-value">
              {values.amount?.toLocaleString('ru-RU')} ₽
            </div>
          </div>
        </div>

        <h3 className="prescoring-form__section-title">Contact Information</h3>

        <div className="prescoring-form__fields">
          <div className="prescoring-form__field">
            <Label htmlFor="lastName">
              Your last name <span className="prescoring-form__required">*</span>
            </Label>
            <Input
              id="lastName"
              placeholder="For Example Doe"
              {...register('lastName')}
              error={errors.lastName?.message}
              success={!errors.lastName && Boolean(values.lastName)}
            />
          </div>

          <div className="prescoring-form__field">
            <Label htmlFor="firstName">
              Your first name <span className="prescoring-form__required">*</span>
            </Label>
            <Input
              id="firstName"
              placeholder="For Example Jhon"
              {...register('firstName')}
              error={errors.firstName?.message}
              success={!errors.firstName && Boolean(values.firstName)}
            />
          </div>

          <div className="prescoring-form__field">
            <Label htmlFor="middleName">Your patronymic</Label>
            <Input
              id="middleName"
              placeholder="For Example Victorovich"
              {...register('middleName')}
              error={errors.middleName?.message}
            />
          </div>

          <div className="prescoring-form__field">
            <Label htmlFor="term">
              Select term <span className="prescoring-form__required">*</span>
            </Label>
            <Select
              id="term"
              {...register('term', { valueAsNumber: true })}
              options={[
                { value: 6, label: '6 month' },
                { value: 12, label: '12 month' },
                { value: 18, label: '18 month' },
                { value: 24, label: '24 month' },
              ]}
              error={errors.term?.message}
            />
          </div>

          <div className="prescoring-form__field">
            <Label htmlFor="email">
              Your email <span className="prescoring-form__required">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="test@gmail.com"
              {...register('email')}
              error={errors.email?.message}
              success={!errors.email && Boolean(values.email)}
            />
          </div>

          <div className="prescoring-form__field">
            <Label htmlFor="birthdate">
              Your date of birth <span className="prescoring-form__required">*</span>
            </Label>
            <Input
              id="birthdate"
              type="date"
              placeholder="Select Date and Time"
              {...register('birthdate')}
              error={errors.birthdate?.message}
              success={!errors.birthdate && Boolean(values.birthdate)}
            />
          </div>

          <div className="prescoring-form__field">
            <Label htmlFor="passportSeries">
              Your passport series{' '}
              <span className="prescoring-form__required">*</span>
            </Label>
            <Input
              id="passportSeries"
              placeholder="0000"
              {...register('passportSeries')}
              error={errors.passportSeries?.message}
              success={!errors.passportSeries && Boolean(values.passportSeries)}
            />
          </div>

          <div className="prescoring-form__field">
            <Label htmlFor="passportNumber">
              Your passport number{' '}
              <span className="prescoring-form__required">*</span>
            </Label>
            <Input
              id="passportNumber"
              placeholder="000000"
              {...register('passportNumber')}
              error={errors.passportNumber?.message}
              success={!errors.passportNumber && Boolean(values.passportNumber)}
            />
          </div>
        </div>

        <div className="prescoring-form__actions">
          <button
            type="submit"
            className="prescoring-form__submit"
            disabled={isSubmitting || !isValid}
          >
            {isSubmitting ? <Loader /> : 'Continue'}
          </button>
        </div>

        {submitError && (
          <p className="prescoring-form__error">{submitError}</p>
        )}

        {offers && (
          <div className="prescoring-form__offers">
            <h3>Предложения:</h3>
            <ul>
              {offers.map((offer) => (
                <li key={offer.statementId}>
                  Сумма: {offer.totalAmount}, ставка: {offer.rate}%, платёж:{' '}
                  {offer.monthlyPayment}
                </li>
              ))}
            </ul>
          </div>
        )}
      </form>
    </FormProvider>
  );
};