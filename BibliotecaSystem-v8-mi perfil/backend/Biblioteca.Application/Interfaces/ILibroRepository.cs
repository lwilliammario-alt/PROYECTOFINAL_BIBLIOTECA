using Biblioteca.Domain.Entities;

namespace Biblioteca.Application.Interfaces;

public interface ILibroRepository
{
    List<Libro> GetAll();

    void Add(Libro libro);

    void Delete(Guid id);

    void Update(Libro libro);
}