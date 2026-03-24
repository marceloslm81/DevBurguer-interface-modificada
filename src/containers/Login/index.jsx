import { Container, LeftContainer, RightContainer, Title, Form, InputContainer, Link } from './styles'
import Logo from '../../assets/img/Logo 1.png'
import { Button } from '../../components/Button'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { api, setStoredUser } from '../../services/api'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

export function Login() {
    const navigate = useNavigate()

    const schema = yup
        .object({
            email: yup.string().email('Email inválido').required('Email é obrigatório'),
            password: yup.string().min(6, 'A senha deve ter pelo menos 6 caracteres').required('Senha é obrigatória'),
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
            const { data: body } = await api.post('/sessions', {
                email: data.email,
                password: data.password,
            })
            setStoredUser({
                id: body.id,
                name: body.name,
                email: body.email,
                admin: Boolean(body.admin),
                token: body.token,
            })
            toast.success('Login realizado com sucesso!')
            navigate('/home')
        } catch (err) {
            const msg = err.response?.data?.error || err.response?.data?.message || 'Erro ao realizar login'
            toast.error(msg)
        }
    }

    return (
        <Container>
            <LeftContainer>
                <img src={Logo} alt="logo" />
            </LeftContainer>

            <RightContainer>
                <Title>Olá, seja bem vindo ao <span> Dev Burguer!</span>
                    <br />
                    Acesse com seu <span> Login e senha.</span></Title>

                <Form onSubmit={handleSubmit(onSubmit)}>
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

                    <Button type="submit">Entrar</Button>
                </Form>

                <p>Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link></p>

            </RightContainer>
        </Container>
    )
}
