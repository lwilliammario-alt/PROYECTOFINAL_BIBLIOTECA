using Biblioteca.Application.Interfaces;
using Biblioteca.Domain.Entities;
using Biblioteca.Infrastructure.Data;

namespace Biblioteca.Infrastructure.Repositories;

public class ReservaRepository : IReservaRepository
{
    private readonly BibliotecaDbContext _context;

    public ReservaRepository(BibliotecaDbContext context)
    {
        _context = context;
    }

    public void Add(Reserva reserva)
    {
        _context.Reservas.Add(reserva);
        _context.SaveChanges();
    }

    public List<Reserva> GetAll()
    {
        return _context.Reservas.ToList();
    }

    public List<Reserva> GetByUsuario(Guid usuarioId)
    {
        return _context.Reservas
            .Where(r => r.UsuarioId == usuarioId)
            .ToList();
    }

    public void Reservar(Guid usuarioId, Guid libroId)
    {
        var libro = _context.Libros.FirstOrDefault(l => l.Id == libroId);

        if (libro == null)
            throw new Exception("Libro no encontrado.");

        if (libro.Stock <= 0)
            throw new Exception("Sin stock.");

        libro.Stock--; // Reduce el stock disponible

        var reserva = new Reserva
        {
            Id = Guid.NewGuid(),
            UsuarioId = usuarioId,
            LibroId = libroId,
            FechaReserva = DateTime.UtcNow,
            Estado = "Pendiente"
        };

        _context.Reservas.Add(reserva);
        _context.SaveChanges(); // Guarda ambos cambios en una sola transacción
    }

    // Método reemplazado con el JOIN a Libros
    public object MisReservas(Guid usuarioId)
    {
        return _context.Reservas
            .Where(r => r.UsuarioId == usuarioId)
            .Join(
                _context.Libros,
                r => r.LibroId,
                l => l.Id,
                (r, l) => new
                {
                    r.Id,
                    Libro = l.Titulo,
                    r.FechaReserva,
                    r.Estado
                })
            .OrderByDescending(r => r.FechaReserva)
            .ToList();
    }

    public void Entregar(Guid reservaId)
    {
        var reserva = _context.Reservas.FirstOrDefault(r => r.Id == reservaId);

        if (reserva == null)
            throw new Exception("Reserva no encontrada.");

        reserva.Estado = "Prestado";
        reserva.FechaEntrega = DateTime.UtcNow;

        _context.SaveChanges();
    }

    public void Devolver(Guid reservaId)
    {
        var reserva = _context.Reservas.FirstOrDefault(r => r.Id == reservaId);

        if (reserva == null)
            throw new Exception("Reserva no encontrada.");

        var libro = _context.Libros.First(l => l.Id == reserva.LibroId);

        libro.Stock++;

        reserva.Estado = "Devuelto";
        reserva.FechaDevolucion = DateTime.UtcNow;

        _context.SaveChanges();
    }

    public object GetReservasAdmin()
    {
        return _context.Reservas
            .Join(
                _context.Usuarios,
                r => r.UsuarioId,
                u => u.Id,
                (r, u) => new
                {
                    Reserva = r,
                    Usuario = u
                })
            .Join(
                _context.Libros,
                x => x.Reserva.LibroId,
                l => l.Id,
                (x, l) => new
                {
                    x.Reserva.Id,
                    Estudiante = x.Usuario.Nombre,
                    Libro = l.Titulo,
                    x.Reserva.FechaReserva,
                    x.Reserva.Estado
                })
            .OrderByDescending(x => x.FechaReserva)
            .ToList();
    }
}