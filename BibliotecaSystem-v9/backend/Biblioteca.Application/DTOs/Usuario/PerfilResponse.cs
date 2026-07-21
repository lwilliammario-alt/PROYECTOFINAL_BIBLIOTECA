namespace Biblioteca.Application.DTOs.Usuario;

public class PerfilResponse
{
    public Guid Id { get; set; }

    public string Nombre { get; set; } = string.Empty;

    public string Codigo { get; set; } = string.Empty;

    public string Rol { get; set; } = string.Empty;

    public int ReservasActivas { get; set; }
}