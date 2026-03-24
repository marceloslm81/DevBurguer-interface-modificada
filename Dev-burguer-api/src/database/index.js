import { Sequelize } from 'sequelize';
import databaseConfig from '../config/database.cjs';
import User from '../app/models/User.js';
import Product from '../app/models/Product.js';
import Category from '../app/models/Category.js';

const models = [User, Product, Category];

class Database {
    constructor() {
        this.init();
    }

    async init() {
        this.connection = new Sequelize(databaseConfig)
        
        // Inicializar todos os modelos
        models.map((model) => model.init(this.connection)).map((model) =>
            model.associate && model.associate(this.connection.models));
        
        // Sincronizar com o banco de dados (manter dados existentes)
        try {
            await this.connection.sync({ force: false });
            console.log('Tabelas sincronizadas com sucesso!');
        } catch (error) {
            console.error('Erro ao sincronizar tabelas:', error);
        }
    }
}




export default new Database();
