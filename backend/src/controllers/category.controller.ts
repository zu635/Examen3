import  type { Request, Response } from "express";
import { Category } from "../models/index.ts";

export class CategoryController{
    public async getCategory(req: Request, res: Response) {
        try {
            const limit = Number(req.query.limit ?? 10);
            const page = Number(req.query.page ?? 1);

            const offset = (page - 1) * limit;
            const category = await Category.findAll({ limit, offset });
            const count = await Category.count();

            res.status(200).json({
                data: category,
                page,
                limit,
                count
            });
        } catch (error) {
          res.status(500).json({ message: "internal server error" });
        }
    }   

    public async createCategory(req: Request, res: Response) {
    try {
      const { name, description} = req.body;

      const cat = await Category.findOne({ where: { name: name.trim() } });

      if (cat) {
        return res.status(409).json({ message: "category exits" });
      }

      const category = await Category.create({ name: name.trim(), description: description.trim()});
      res.status(201).json({ message: "Category created", category });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}