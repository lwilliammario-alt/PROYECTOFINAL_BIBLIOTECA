namespace Biblioteca.Application.DTOs.Usuario;

public class CambiarPasswordRequest
{
    public Guid UsuarioId { get; set; }

    public string PasswordNueva { get; set; } = string.Empty;
}