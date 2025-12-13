import { Router, Request, Response } from 'express';
import Product from '../models/Products';

const router = Router();

// GET por ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Producto no encontrado' });
    }
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Error desconocido';
    res.status(400).json({ success: false, error: msg });
  }
});

// PUT actualizar
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Producto no encontrado' });
    }
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Error desconocido';
    res.status(400).json({ success: false, error: msg });
  }
});

// DELETE
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const result = await Product.deleteOne({ _id: req.params.id });
    if (!result.deletedCount) {
      return res.status(404).json({ success: false, message: 'Producto no encontrado' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Error desconocido';
    res.status(400).json({ success: false, error: msg });
  }
});

export default router;