import { useLoginMutation } from '@/features/auth/hooks/useLogin';
import {
  SigninSchema,
  type SigninDto,
} from '@/features/auth/validation/Signin.dto';
import { theme } from '@/styles/theme'; // Import the theme
import { zodResolver } from '@hookform/resolvers/zod';
import styled from '@emotion/styled'; // Import styled
import { isAxiosError } from 'axios';
import { useId } from 'react';
import { useForm } from 'react-hook-form';

// Create Styled Components using the theme

const StyledContainer = styled.div`
  max-width: 400px;
  margin: 64px auto 0 auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: sans-serif;
`;

const Title = styled.h1`
  font-size: ${theme.typography.sizes.md}px;
  color: ${theme.colors.textPrimary};
  font-weight: 500;
  margin: 0 0 16px 0;
`;

const StyledForm = styled.form`
  width: 100%;
  margin-top: 8px;
`;

const InputGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: ${theme.colors.textPrimary};
`;

const Input = styled.input<{ hasError?: boolean }>`
  width: 100%;
  padding: 12px 8px;
  box-sizing: border-box;
  border-radius: 4px;
  border: 1px solid ${props => (props.hasError ? 'red' : theme.colors.border)};
  &:focus {
    outline: 2px solid ${theme.colors.brand};
    border-color: transparent;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 16px;
  margin-bottom: 16px;
  border: none;
  border-radius: 4px;
  background-color: ${theme.colors.brand};
  color: ${theme.colors.textOnDark};
  cursor: pointer;
  font-size: ${theme.typography.sizes.sm}px;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${theme.colors.brandHover};
  }

  &:disabled {
    background-color: ${theme.colors.border};
    cursor: not-allowed;
  }
`;

const ErrorText = styled.p`
  color: red;
  font-size: 12px;
  margin: 4px 0 0 0;
`;

const Alert = styled.div`
  color: #d32f2f;
  background-color: #fdeded;
  border: 1px solid #fbc3c3;
  border-radius: 4px;
  padding: 8px 16px;
  width: 100%;
  box-sizing: border-box;
  margin: 8px 0;
`;

const LoginPage = () => {
  const emailId = useId();
  const passwordId = useId();

  const { mutate, isPending, error } = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninDto>({
    resolver: zodResolver(SigninSchema),
  });

  const onSubmit = (data: SigninDto) => {
    mutate(data);
  };

  const getErrorMessage = (error: unknown): string => {
    if (isAxiosError(error)) {
      return error.response?.data?.message || 'An unexpected API error occurred';
    }
    if (error instanceof Error) {
      return error.message;
    }
    return 'An unknown error occurred';
  };

  const errorMessage = error ? getErrorMessage(error) : null;

  return (
    <StyledContainer>
      <Title>Login</Title>
      <StyledForm onSubmit={handleSubmit(onSubmit)}>
        <InputGroup>
          <Label htmlFor={emailId}>Email Address</Label>
          <Input
            id={emailId}
            type="email"
            autoComplete="email"
            autoFocus
            {...register('email')}
            hasError={!!errors.email}
          />
          {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
        </InputGroup>

        <InputGroup>
          <Label htmlFor={passwordId}>Password</Label>
          <Input
            id={passwordId}
            type="password"
            autoComplete="current-password"
            {...register('password')}
            hasError={!!errors.password}
          />
          {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
        </InputGroup>

        {errorMessage && <Alert>{errorMessage}</Alert>}

        <Button type="submit" disabled={isPending}>
          {isPending ? 'Loading...' : 'Sign In'}
        </Button>
      </StyledForm>
    </StyledContainer>
  );
};

export default LoginPage;
