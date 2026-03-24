import * as Yup from 'yup';
import { Op } from 'sequelize';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import OrderItem from '../models/OrderItem.js';

class OrderController {
    async store(request, response) {
        const schema = Yup.object().shape({
            name: Yup.string(),
            price: Yup.number(),
            category_id: Yup.number(),
            offer: Yup.boolean(),
            products: Yup.array()
                .required()
                .min(1)
                .of(
                    Yup.object().shape({
                        id: Yup.number().required(),
                        quantity: Yup.number().required().min(1),
                    }),
                ),
        });

        try {
            schema.validateSync(request.body, { abortEarly: false, strict: false });
        } catch (err) {
            return response.status(400).json({ error: err.errors });
        }

        const { products } = request.body;
        const productsIds = [...new Set(products.map((p) => p.id))];

        const foundProducts = await Product.findAll({
            where: { id: { [Op.in]: productsIds } },
            include: {
                model: Category,
                as: 'category',
                attributes: ['name'],
            },
        });

        if (foundProducts.length !== productsIds.length) {
            return response.status(400).json({ error: 'One or more products were not found' });
        }

        const mapedProducts = foundProducts.map((product) => {
            const line = products.find((p) => p.id === product.id);
            const quantity = line ? line.quantity : 1;
            return {
                id: product.id,
                name: product.name,
                price: product.price,
                category: product.category ? product.category.name : '',
                quantity,
                url: product.url,
            };
        });

        // Calcular total do pedido
        const total = mapedProducts.reduce((sum, product) => {
            return sum + (product.price * product.quantity);
        }, 0);

        // Criar pedido no SQLite
        const transaction = await Order.sequelize.transaction();
        
        try {
            const order = await Order.create({
                user_id: request.userId,
                user_name: request.userName || 'Cliente',
                status: 'Pedido Realizado',
                total: total,
            }, { transaction });

            // Criar itens do pedido
            for (const product of mapedProducts) {
                await OrderItem.create({
                    order_id: order.id,
                    product_id: product.id,
                    product_name: product.name,
                    product_price: product.price,
                    category_name: product.category,
                    quantity: product.quantity,
                }, { transaction });
            }

            await transaction.commit();

            return response.status(201).json({
                id: order.id,
                user_id: order.user_id,
                user_name: order.user_name,
                status: order.status,
                total: order.total,
                products: mapedProducts,
                created_at: order.created_at,
                updated_at: order.updated_at,
            });

        } catch (error) {
            await transaction.rollback();
            throw error;
        }
    }

    async update(request, response) {
        const schema = Yup.object({
            status: Yup.string().required(),
        });

        try {
            schema.validateSync(request.body, { abortEarly: false, strict: true });
        } catch (err) {
            return response.status(400).json({ error: err.errors });
        }

        const { status } = request.body;
        const { id } = request.params;

        // Validar ID (deve ser número para SQLite)
        if (isNaN(id)) {
            return response.status(400).json({ error: 'Invalid order id' });
        }

        try {
            const order = await Order.findByPk(id);
            if (!order) {
                return response.status(404).json({ error: 'Order not found' });
            }

            await order.update({ status });
            
        } catch (err) {
            return response.status(400).json({ error: err.message });
        }

        return response.status(200).json({ message: 'Order status updated successfully' });
    }

    async index(_request, response) {
        try {
            const orders = await Order.findAll({
                order: [['created_at', 'DESC']],
                include: [
                    {
                        association: 'items',
                        attributes: ['id', 'product_id', 'product_name', 'product_price', 'category_name', 'quantity']
                    }
                ]
            });
            
            // Formatar resposta para manter compatibilidade com frontend
            const formattedOrders = orders.map(order => ({
                id: order.id,
                user: order.user_id,
                name: order.user_name,
                status: order.status,
                total: order.total,
                products: order.items ? order.items.map(item => ({
                    id: item.product_id,
                    name: item.product_name,
                    price: item.product_price,
                    category: item.category_name,
                    quantity: item.quantity,
                    url: '' // URL não está sendo armazenada atualmente
                })) : [],
                createdAt: order.created_at,
                updatedAt: order.updated_at
            }));
            
            return response.status(200).json(formattedOrders);
            
        } catch (error) {
            console.error('Error fetching orders:', error);
            return response.status(500).json({ error: 'Internal server error' });
        }
    }
}

export default new OrderController();
