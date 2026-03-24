import * as Yup from 'yup';
import Category from '../models/Category.js';

class CategoryController {
    async store(request, response) {
        const schema = Yup.object().shape({
            name: Yup.string().required(),
        });

        try {
            schema.validateSync(request.body, { abortEarly: false });
        } catch (err) {
            return response.status(400).json({ error: err.errors });
        }

        const { name } = request.body;

        let path = null;
        if (request.file) {
            path = request.file.filename;
        }

        const existsCategory = await Category.findOne({
            where: { name },
        });

        if (existsCategory) {
            return response.status(400).json({ error: 'Category already exists' });
        }

        const category = await Category.create({ name, path });

        return response.status(201).json(category);
    }

    async index(_request, response) {
        const categories = await Category.findAll();

        return response.status(200).json(categories);
    }
}

export default new CategoryController();
