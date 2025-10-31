 const express =require ('express');
 const mysql =require ('mysql2/promise');

 const app= express();
 const PORT=3000;

 app.use(express.json());

 async function startServer() {
    const connection= await mysql.createConnection(
        {
            host: 'localhost',
            user: 'root',
            password: 'root',
            database: 'movies'
        }
    );
  app.get('/film', async (req, res)=> {
    try {
        const page= parseInt(req.query.page) || 1; 
        const pagesize = parseInt(req.query.limit) || 5;
        const offset = (page - 1) * pagesize;

        const [rows]= await connection.execute(
            'SELECT title FROM film ORDER BY idfilm LIMIT ? OFFSET ?',
            [pagesize.toString(), offset.toString()]
        );

        const [countResult]= await connection.execute('SELECT COUNT(*) AS total FROM film')
        const total = countResult[0].total || 0;

        res.json({
            current_page:page,
            page_size: pagesize,
            data: rows,
            total: total
        });
    }
    catch (err){
        console.error(err);
        res.status(500).json({error: 'Error interno'})
    }

  });

  app.listen(PORT, () => {
    console.log('Servidor corriendo http://localhost:3000/film')
  });
}

startServer();
