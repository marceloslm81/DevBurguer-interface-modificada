import { Model, Sequelize } from "sequelize";

class Order extends Model {
    static init(sequelize) {
        super.init(
            {
                user_id: Sequelize.UUID,
                user_name: Sequelize.STRING,
                status: Sequelize.STRING,
                total: Sequelize.DECIMAL(10, 2),
            },
            {
                sequelize,
                tableName: 'orders',
                underscored: true,
            }
        );
        return this;
    }

    static associate(models) {
        this.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
        this.hasMany(models.OrderItem, { foreignKey: 'order_id', as: 'items' });
    }
}

export default Order;