using Biblioteca.Application.Interfaces;
using Biblioteca.Domain.Entities;
using Biblioteca.Infrastructure.Data;

namespace Biblioteca.Infrastructure.Repositories;

public class LibroRepository : ILibroRepository
{
    private readonly BibliotecaDbContext _context;

    public LibroRepository(BibliotecaDbContext context)
    {
        _context = context;
    }

    public List<Libro> GetAll()
    {
        return _context.Libros.ToList();
    }

    public void Add(Libro libro)
    {
        _context.Libros.Add(libro);

        _context.SaveChanges();
    }

    public void Delete(Guid id)
    {
        var libro = _context.Libros
            .FirstOrDefault(l => l.Id == id);

        if (libro != null)
        {
            _context.Libros.Remove(libro);

            _context.SaveChanges();
        }
    }

    public void Update(Libro libro)
    {
        var libroExistente = _context.Libros
            .FirstOrDefault(l => l.Id == libro.Id);

        if (libroExistente != null)
        {
            libroExistente.Titulo = libro.Titulo;
            libroExistente.Autor = libro.Autor;
            libroExistente.Categoria = libro.Categoria;
            libroExistente.Stock = libro.Stock;

            _context.SaveChanges();
        }
    }
}