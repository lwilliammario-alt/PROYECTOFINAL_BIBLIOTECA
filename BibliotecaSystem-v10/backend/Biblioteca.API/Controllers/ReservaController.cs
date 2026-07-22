using Biblioteca.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Biblioteca.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReservaController : ControllerBase
{
    private readonly IReservaRepository _reservaRepository;

    public ReservaController(IReservaRepository reservaRepository)
    {
        _reservaRepository = reservaRepository;
    }

    [Authorize]
    [HttpPost]
    public IActionResult Add([FromBody] ReservaRequest request)
    {
        try
        {
            _reservaRepository.Reservar(
                request.UsuarioId,
                request.LibroId
            );

            return Ok(new
            {
                message = "Reserva realizada correctamente"
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                message = ex.InnerException?.Message ?? ex.Message
            });
        }
    }

    [Authorize]
    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(_reservaRepository.GetAll());
    }

    [Authorize]
    [HttpGet("mis/{usuarioId}")]
    public IActionResult MisReservas(Guid usuarioId)
    {
        return Ok(_reservaRepository.MisReservas(usuarioId));
    }

    [Authorize]
    [HttpPut("entregar/{id}")]
    public IActionResult Entregar(Guid id)
    {
        try
        {
            _reservaRepository.Entregar(id);

            return Ok(new
            {
                message = "Libro entregado correctamente."
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                message = ex.InnerException?.Message ?? ex.Message
            });
        }
    }

    [Authorize]
    [HttpPut("devolver/{id}")]
    public IActionResult Devolver(Guid id)
    {
        try
        {
            _reservaRepository.Devolver(id);

            return Ok(new
            {
                message = "Libro devuelto correctamente."
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                message = ex.InnerException?.Message ?? ex.Message
            });
        }
    }

    [Authorize]
    [HttpGet("admin")]
    public IActionResult GetReservasAdmin()
    {
        try
        {
            return Ok(_reservaRepository.GetReservasAdmin());
        }
        catch (Exception ex)
        {
            return BadRequest(new
            {
                message = ex.InnerException?.Message ?? ex.Message
            });
        }
    }
}

public class ReservaRequest
{
    public Guid UsuarioId { get; set; }

    public Guid LibroId { get; set; }
}