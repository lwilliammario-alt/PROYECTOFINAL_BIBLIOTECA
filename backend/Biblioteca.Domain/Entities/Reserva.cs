namespace Biblioteca.Domain.Entities;

public class Reserva
{
    public Guid Id { get; set; }

    public Guid UsuarioId { get; set; }

    public Guid LibroId { get; set; }

    public DateTime FechaReserva { get; set; }

    public DateTime? FechaEntrega { get; set; }

    public DateTime? FechaDevolucion { get; set; }

    public string Estado { get; set; } = "Pendiente";
}