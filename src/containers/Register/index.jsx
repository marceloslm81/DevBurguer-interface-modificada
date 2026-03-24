import { Container, LeftContainer, RightContainer, Title, Form, InputContainer, Link } from './styles'
import Logo from '../../assets/img/Logo 1.png'
import { Button } from '../../components/Button'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { api } from '../../services/api'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export function Register() {
    const navigate = useNavigate()

    const schema = yup
        .object({
            name: yup.string().required('Nome é obrigatório'),
            email: yup.string().email('Email inválido').required('Email é obrigatório'),
            password: yup.string().min(6, 'A senha deve ter pelo menos 6 caracteres').required('Senha é obrigatória'),
            confirmPassword: yup.string().oneOf([yup.ref('password')], 'As senhas não coincidem').required('Confirmação de senha é obrigatória'),
        })
        .required()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })

    const onSubmit = async (data) => {
        try {
            const response = await api.post(
                '/users',
                {
                    name: data.name,
                    email: data.email,
                    password: data.password,
                },
                { validateStatus: () => true }
            )

            if (response.status === 201) {
                toast.success('Cadastro realizado com sucesso!')
                navigate('/login')
                return
            }

            if ([502, 503, 504].includes(response.status)) {
                toast.error('Servidor indisponível no momento. Tente novamente em instantes.')
                return
            }

            if (response.status === 400) {
                const msg =
                    response.data?.message ||
                    (Array.isArray(response.data?.error) ? response.data.error.join(', ') : response.data?.error) ||
                    'Não foi possível cadastrar'
                toast.error(msg)
                return
            }

            toast.error('Erro ao realizar cadastro')
        } catch {
            toast.error('Falha de conexão. Verifique sua internet ou tente novamente mais tarde.')
        }
    }

    return (
        <Container>
            <LeftContainer>
                <img src={Logo} alt="logo" />
            </LeftContainer>

            <RightContainer>
                <Title>Criar Conta</Title>

                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer>
                        <label>Nome</label>
                        <input type="text" {...register('name')} />
                        <p>{errors?.name?.message}</p>
                    </InputContainer>
                    <InputContainer>
                        <label>Email</label>
                        <input type="email" {...register('email')} />
                        <p>{errors?.email?.message}</p>
                    </InputContainer>
                    <InputContainer>
                        <label>Senha</label>
                        <input type="password" {...register('password')} />
                        <p>{errors?.password?.message}</p>
                    </InputContainer>
                    <InputContainer>
                        <label>Confirmar Senha</label>
                        <input type="password" {...register('confirmPassword')} />
                        <p>{errors?.confirmPassword?.message}</p>
                    </InputContainer>

                    <Button type="submit">Criar Conta</Button>
                </Form>
                <p>Já tem uma conta? <Link to="/login">Faça login</Link></p>
            </RightContainer>
        </Container>
    )
}
