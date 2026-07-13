using Biblioteca.Domain.Entities;

namespace Biblioteca.Application.Interfaces;

public interface IReservaRepository
{
    void Add(Reserva reserva);

    void Reservar(Guid usuarioId, Guid libroId);

    List<Reserva> GetAll();

    List<Reserva> GetByUsuario(Guid usuarioId);

    object MisReservas(Guid usuarioId);

    // Nuevos métodos para la gestión del ciclo de vida de la reserva
    void Entregar(Guid reservaId);

    void Devolver(Guid reservaId);

    object GetReservasAdmin();
}