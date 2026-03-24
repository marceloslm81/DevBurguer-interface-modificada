import { Model, Sequelize } from "sequelize";

class OrderItem extends Model {
    static init(sequelize) {
        super.init(
            {
                order_id: Sequelize.INTEGER,
                product_id: Sequelize.INTEGER,
                product_name: Sequelize.STRING,
                product_price: Sequelize.DECIMAL(10, 2),
                category_name: Sequelize.STRING,
                quantity: Sequelize.INTEGER,
            },
            {
                sequelize,
                tableName: 'order_items',
                underscored: true,
            }
        );
        return this;
    }

    static associate(models) {
        this.belongsTo(models.Order, { foreignKey: 'order_id', as: 'order' });
        this.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
    }
}

export default OrderItem;