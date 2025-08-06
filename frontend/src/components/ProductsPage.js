// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import axios from 'axios';
// import {
//   AppBar, Toolbar, Typography, Button, Container, Card, CardContent, Grid, TextField, CircularProgress, Box, IconButton, Dialog, DialogTitle, DialogContent, DialogActions,
//   Snackbar, Alert, CardMedia
// } from '@mui/material';
// import DeleteIcon from '@mui/icons-material/Delete';
// import EditIcon from '@mui/icons-material/Edit';

// // API base URL
// const API_BASE_URL = 'http://localhost:8000';

// function ProductsPage() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
//   const [productToDelete, setProductToDelete] = useState(null);
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: '',
//     severity: 'success'
//   });

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await axios.get(`${API_BASE_URL}/api/products`);
//         setProducts(response.data);
//       } catch (error) {
//         console.error('Error fetching products:', error);
//         setError('Failed to load products. Please try again later.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   const filteredProducts = products.filter(product =>
//     product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     product.description?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleDeleteClick = (product) => {
//     setProductToDelete(product);
//     setDeleteDialogOpen(true);
//   };

//   const handleDeleteConfirm = async () => {
//     try {
//       await axios.delete(`${API_BASE_URL}/api/products/${productToDelete.id}`);
//       setProducts(products.filter(p => p.id !== productToDelete.id));
//       setSnackbar({
//         open: true,
//         message: 'Product deleted successfully',
//         severity: 'success'
//       });
//     } catch (error) {
//       console.error('Error deleting product:', error);
//       setSnackbar({
//         open: true,
//         message: 'Failed to delete product',
//         severity: 'error'
//       });
//     } finally {
//       setDeleteDialogOpen(false);
//       setProductToDelete(null);
//     }
//   };

//   const handleCloseSnackbar = () => {
//     setSnackbar({ ...snackbar, open: false });
//   };

//   if (loading) {
//     return (
//       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
//         <Alert severity="error">{error}</Alert>
//       </Box>
//     );
//   }

//   return (
//     <>
//       <AppBar position="static">
//         <Toolbar>
//           <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
//             Skincare Products
//           </Typography>
//           <Button color="inherit" component={Link} to="/">Home</Button>
//           <Button color="inherit" component={Link} to="/add">Add Product</Button>
//         </Toolbar>
//       </AppBar>

//       <Container sx={{ mt: 4, mb: 4 }}>
//         <TextField
//           fullWidth
//           label="Search Products"
//           variant="outlined"
//           sx={{ mb: 3 }}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />

//         {filteredProducts.length === 0 ? (
//           <Box sx={{ textAlign: 'center', mt: 4 }}>
//             <Typography variant="h6">
//               {searchTerm ? 'No products match your search' : 'No products available'}
//             </Typography>
//             {!searchTerm && (
//               <Button
//                 variant="contained"
//                 color="primary"
//                 component={Link}
//                 to="/add"
//                 sx={{ mt: 2 }}
//               >
//                 Add Your First Product
//               </Button>
//             )}
//           </Box>
//         ) : (
//           <Grid container spacing={3}>
//             {filteredProducts.map((product) => (
//               <Grid item xs={12} sm={6} md={4} key={product.id}>
//                 <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//                   {product.imageUrl && (
//                     <CardMedia
//                       component="img"
//                       height="200"
//                       image={product.imageUrl}
//                       alt={product.name}
//                       sx={{ objectFit: 'contain', backgroundColor: '#f5f5f5' }}
//                     />
//                   )}
//                   <CardContent sx={{ flexGrow: 1 }}>
//                     <Typography gutterBottom variant="h5" component="div">
//                       {product.name || 'Product Name'}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
//                       {product.description || 'Product description'}
//                     </Typography>
//                     <Typography variant="body2" sx={{ mb: 1 }}>
//                       <strong>Price:</strong> ${product.price?.toFixed(2) || '0.00'}
//                     </Typography>
//                     <Typography variant="body2" sx={{ mb: 2 }}>
//                       <strong>Category:</strong> {product.category || 'Uncategorized'}
//                     </Typography>
//                   </CardContent>
//                   <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between' }}>
//                     <Button
//                       size="small"
//                       href={product.url || '#'}
//                       target="_blank"
//                     >
//                       View Details
//                     </Button>
//                     <Box>
//                       <IconButton
//                         color="primary"
//                         component={Link}
//                         to={`/edit/${product.id}`}
//                       >
//                         <EditIcon />
//                       </IconButton>
//                       <IconButton
//                         color="error"
//                         onClick={() => handleDeleteClick(product)}
//                       >
//                         <DeleteIcon />
//                       </IconButton>
//                     </Box>
//                   </Box>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>
//         )}
//       </Container>

//       {/* Delete Confirmation Dialog */}
//       <Dialog
//         open={deleteDialogOpen}
//         onClose={() => setDeleteDialogOpen(false)}
//       >
//         <DialogTitle>Delete Product</DialogTitle>
//         <DialogContent>
//           Are you sure you want to delete "{productToDelete?.name}"?
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
//           <Button onClick={handleDeleteConfirm} color="error">Delete</Button>
//         </DialogActions>
//       </Dialog>

//       {/* Snackbar Notification */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={6000}
//         onClose={handleCloseSnackbar}
//       >
//         <Alert
//           onClose={handleCloseSnackbar}
//           severity={snackbar.severity}
//           sx={{ width: '100%' }}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </>
//   );
// }

// export default ProductsPage;
// 

// ProductsPage.js
// ProductsPage.js
import React, { useEffect, useState } from 'react';
import './ProductsPage.css';
import axios from 'axios';

const BASE_URL = 'http://localhost:8000';

const categoryList = [
  'SERUM', 'MIST', 'CLEANSER', 'TONER',
  'SUNSCREEN', 'MOISTURISERS', 'BODY WASH',
  'FACE WASH', 'BODY LOTION', 'LIP'
];

const ITEMS_PER_PAGE = 9;

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [modalProduct, setModalProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    axios.get(`${BASE_URL}/api/products`)
      .then(res => {
        setProducts(res.data);
        setFiltered(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    const lower = searchTerm.toLowerCase();
    let result = products;

    if (searchTerm) {
      result = products.filter(p =>
        p.name.toLowerCase().includes(lower) ||
        p.brand.toLowerCase().includes(lower) ||
        p.concerns?.some(c => c.toLowerCase().includes(lower))
      );
    } else if (activeCategory) {
      result = products.filter(p =>
        p.product_type.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    setFiltered(result);
    setCurrentPage(1); // Reset to first page on new filter/search
  }, [searchTerm, activeCategory, products]);

  const indexOfLast = currentPage * ITEMS_PER_PAGE;
  const indexOfFirst = indexOfLast - ITEMS_PER_PAGE;
  const currentProducts = filtered.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const handlePageChange = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) {
      setCurrentPage(pageNum);
    }
  };

  return (
    <div className="products-page">
      <h1 className="page-title">Explore Skincare Products</h1>

      <div className="search-filter-container">
        <input
          className="search-bar"
          type="text"
          placeholder="Search by name, brand, or concern"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />

        <div className="filter-buttons">
          {categoryList.map(type => (
            <button
              key={type}
              className={`filter-btn ${activeCategory === type ? 'active' : ''}`}
              onClick={() => setActiveCategory(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {currentProducts.map((product, index) => (
          <div className="product-card" key={index} onClick={() => setModalProduct(product)}>
            <div className="product-image-container">
              <img
                src={`http://localhost:8000${product.imageUrl}?v=${Date.now()}`}
                alt={product.name}
                className="product-image"
              />
            </div>
            <div className="product-info">
              <div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-brand">{product.brand}</p>
              </div>
              <span className="product-type-badge">{product.product_type}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="page-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ‹ Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
              onClick={() => handlePageChange(i + 1)}
            >
              {i + 1}
            </button>
          ))}
          <button
            className="page-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next ›
          </button>
        </div>
      )}

      {/* {modalProduct && (
        <div className="modal-overlay" onClick={() => setModalProduct(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setModalProduct(null)}>×</button>
            <img
              src={`${BASE_URL}/api/product-images/${modalProduct.image_filename}?v=${Date.now()}`}
              alt={modalProduct.name}
              className="modal-image"
            />

            <h2>{modalProduct.name}</h2>
            <p><strong>Brand:</strong> {modalProduct.brand}</p>
            <p><strong>Type:</strong> {modalProduct.product_type}</p>
            {modalProduct.benefits && <p><strong>Benefits:</strong> {modalProduct.benefits}</p>}
            {modalProduct.concerns && <p><strong>Concerns:</strong> {modalProduct.concerns.join(', ')}</p>}
            {modalProduct.ingredients && <p><strong>Ingredients:</strong> {modalProduct.ingredients}</p>}
            {modalProduct.usage && <p><strong>Usage:</strong> {modalProduct.usage}</p>}
          </div>
        </div>
      )} */}
          {modalProduct && (
  <div className="modal-overlay" onClick={() => setModalProduct(null)}>
    <div className="modern-modal" onClick={(e) => e.stopPropagation()}>
      <button className="close-modal" onClick={() => setModalProduct(null)}>×</button>

      <div className="modal-image-container">
        <img
          src={`${BASE_URL}/api/product-images/${modalProduct.image_filename}?v=${Date.now()}`}
          alt={modalProduct.name}
          className="modal-image-large"
        />
      </div>

      <div className="modal-info-section">
        <h2 className="modal-product-name">{modalProduct.name}</h2>
        <p className="modal-brand-name">{modalProduct.brand}</p>
        <div className="modern-badge">{modalProduct.product_type}</div>

        <div className="modal-info-blocks">
          {modalProduct.benefits && (
            <div>
              <h4>✨ Benefits</h4>
              <p>{modalProduct.benefits}</p>
            </div>
          )}
          {modalProduct.concerns?.length > 0 && (
            <div>
              <h4>💧 Concerns</h4>
              <p>{modalProduct.concerns.join(', ')}</p>
            </div>
          )}
          {modalProduct.ingredients && (
            <div>
              <h4>🌿 Ingredients</h4>
              <p>{modalProduct.ingredients}</p>
            </div>
          )}
          {modalProduct.usage && (
            <div>
              <h4>🧴 Usage</h4>
              <p>{modalProduct.usage}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default ProductsPage;

