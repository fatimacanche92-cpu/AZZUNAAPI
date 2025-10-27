const { pool } = require('../config/db');

// Obtener todos los productos
exports.getAllProductos = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PRODUCTOS');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

// Obtener un producto por ID
exports.getProductoById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM PRODUCTOS WHERE id_producto = ?', [id]);
    if (rows.length <= 0) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }
    res.status(200).json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

// Crear un nuevo producto
exports.createProducto = async (req, res) => {
  try {
    // El fk_usuario ahora se toma del usuario autenticado por el middleware 'protect'
    const fk_usuario = req.user.id_usuario;
    const { nombre_producto, descripcion, precio, stock } = req.body;

    // El fk_usuario ya no es necesario en la validación del body
    if (!nombre_producto) {
        return res.status(400).json({ message: 'El nombre del producto es requerido.' });
    }
    const [result] = await pool.query(
      'INSERT INTO PRODUCTOS (nombre_producto, descripcion, precio, stock, fk_usuario) VALUES (?, ?, ?, ?, ?)',
      [nombre_producto, descripcion, precio, stock, fk_usuario]
    );
    res.status(201).json({
      id_producto: result.insertId,
      nombre_producto,
      descripcion,
      precio,
      stock,
      fk_usuario
    });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

// Actualizar un producto
exports.updateProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre_producto, descripcion, precio, stock } = req.body;
        const id_usuario_autenticado = req.user.id_usuario;

        // Verificación: Asegurarse de que el producto pertenece al usuario que intenta actualizarlo
        const [producto] = await pool.query('SELECT fk_usuario FROM PRODUCTOS WHERE id_producto = ?', [id]);
        if (producto.length === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        if (producto[0].fk_usuario !== id_usuario_autenticado) {
            return res.status(403).json({ message: 'Acción no permitida. No eres el propietario de este producto.' });
        }

        const [result] = await pool.query(
            'UPDATE PRODUCTOS SET nombre_producto = ?, descripcion = ?, precio = ?, stock = ? WHERE id_producto = ?',
            [nombre_producto, descripcion, precio, stock, id]
        );
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }

        res.status(200).json({ message: 'Producto actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor', error });
    }
};

// Eliminar un producto
exports.deleteProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const id_usuario_autenticado = req.user.id_usuario;

        // Verificación: Asegurarse de que el producto pertenece al usuario que intenta eliminarlo
        const [producto] = await pool.query('SELECT fk_usuario FROM PRODUCTOS WHERE id_producto = ?', [id]);
        if (producto.length === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }
        if (producto[0].fk_usuario !== id_usuario_autenticado) {
            return res.status(403).json({ message: 'Acción no permitida. No eres el propietario de este producto.' });
        }

        const [result] = await pool.query('DELETE FROM PRODUCTOS WHERE id_producto = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Producto no encontrado' });
        }

        res.status(200).json({ message: 'Producto eliminado correctamente' });
    } catch (error) {
        // Manejar error de clave foránea (si el producto tiene imágenes, etc.)
        if (error.code === 'ER_ROW_IS_REFERENCED_2') { // Error específico de MySQL para FK constraints
            return res.status(400).json({ message: 'No se puede eliminar el producto porque está siendo referenciado en otras tablas (imágenes, movimientos, etc.).' });
        }
        res.status(500).json({ message: 'Error en el servidor', error });
    }
};
