using Biblioteca.Application.DTOs.Usuario;
using Biblioteca.Domain.Entities;

namespace Biblioteca.Application.Interfaces;

public interface IUsuarioRepository
{
    // Métodos existentes
    Usuario? GetByCodigo(string codigo);

    void Add(Usuario usuario);

    // Métodos de perfil y seguridad
    PerfilResponse? ObtenerPerfil(Guid usuarioId);

    void ActualizarCorreo(Guid usuarioId, string correo);

    void CambiarPassword(Guid usuarioId, string password);
}