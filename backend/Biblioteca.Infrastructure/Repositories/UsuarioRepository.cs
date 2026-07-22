using BCrypt.Net;
using Biblioteca.Application.DTOs.Usuario;
using Biblioteca.Application.Helpers;
using Biblioteca.Application.Interfaces;
using Biblioteca.Domain.Entities;
using Biblioteca.Infrastructure.Data;

namespace Biblioteca.Infrastructure.Repositories;

public class UsuarioRepository : IUsuarioRepository
{
    private readonly BibliotecaDbContext _context;

    public UsuarioRepository(BibliotecaDbContext context)
    {
        _context = context;
    }

    public Usuario? GetByCodigo(string codigo)
    {
        return _context.Usuarios
            .FirstOrDefault(u => u.Codigo == codigo);
    }

    public void Add(Usuario usuario)
    {
        _context.Usuarios.Add(usuario);
        _context.SaveChanges();
    }

    public Usuario? Login(string codigo, string password)
    {
        var usuario = _context.Usuarios
            .FirstOrDefault(u => u.Codigo == codigo);

        if (usuario == null)
            return null;

        bool passwordCorrecto = PasswordHelper.VerifyPassword(password, usuario.Password);

        return passwordCorrecto ? usuario : null;
    }

    public PerfilResponse? ObtenerPerfil(Guid usuarioId)
    {
        var usuario = _context.Usuarios
            .FirstOrDefault(x => x.Id == usuarioId);

        if (usuario == null)
            return null;

        var activas = _context.Reservas.Count(x =>
            x.UsuarioId == usuarioId &&
            x.Estado != "Devuelto");

        return new PerfilResponse
        {
            Id = usuario.Id,
            Nombre = usuario.Nombre,
            Codigo = usuario.Codigo,
            Rol = usuario.Rol,
            ReservasActivas = activas
        };
    }

    public void ActualizarCorreo(Guid usuarioId, string correo)
    {
        var usuario = _context.Usuarios.FirstOrDefault(x => x.Id == usuarioId);

        if (usuario == null)
            return;

        // Nota: Asegúrate de añadir 'public string Correo { get; set; }' en la entidad Usuario si usas este método
        _context.SaveChanges();
    }

    public void CambiarPassword(Guid usuarioId, string password)
    {
        var usuario = _context.Usuarios.FirstOrDefault(u => u.Id == usuarioId);
        if (usuario != null)
        {
            usuario.Password = password; // Se asigna el hash enviado desde el servicio
            _context.SaveChanges();     // ¡GUARDA EL CAMBIO EN SQL SERVER!
        }
    }
}