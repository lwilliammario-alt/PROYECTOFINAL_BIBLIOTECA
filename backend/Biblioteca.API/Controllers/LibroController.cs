using Biblioteca.Application.Interfaces;
using Biblioteca.Domain.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OfficeOpenXml;

namespace Biblioteca.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LibroController : ControllerBase
{
    private readonly ILibroRepository _libroRepository;

    public LibroController(ILibroRepository libroRepository)
    {
        _libroRepository = libroRepository;
    }

    [HttpGet]
    public IActionResult GetAll()
    {
        var libros = _libroRepository.GetAll();
        return Ok(libros);
    }

    [Authorize]
    [HttpPost]
    public IActionResult Add(Libro libro)
    {
        libro.Id = Guid.NewGuid();

        libro.Titulo = LimpiarTexto(libro.Titulo);
        libro.Autor = LimpiarTexto(libro.Autor);
        libro.Categoria = LimpiarTexto(libro.Categoria);

        _libroRepository.Add(libro);

        return Ok(new
        {
            message = "Libro agregado correctamente"
        });
    }

    [Authorize]
    [HttpPut]
    public IActionResult Update(Libro libro)
    {
        libro.Titulo = LimpiarTexto(libro.Titulo);
        libro.Autor = LimpiarTexto(libro.Autor);
        libro.Categoria = LimpiarTexto(libro.Categoria);

        _libroRepository.Update(libro);

        return Ok(new
        {
            message = "Libro actualizado correctamente"
        });
    }

    [Authorize]
    [HttpDelete("{id}")]
    public IActionResult Delete(Guid id)
    {
        _libroRepository.Delete(id);

        return Ok(new
        {
            message = "Libro eliminado correctamente"
        });
    }

    // ---------------------------------------------------------
    // ENDPOINTS DE EXCEL (Sintaxis actualizada EPPlus 8)
    // ---------------------------------------------------------

    [HttpGet("descargar-plantilla")]
    public IActionResult DescargarPlantilla()
    {
        ExcelPackage.License.SetNonCommercialPersonal("BibliotecaSystem");

        using (var package = new ExcelPackage())
        {
            var worksheet = package.Workbook.Worksheets.Add("Plantilla_Libros");

            // Encabezados
            worksheet.Cells[1, 1].Value = "Titulo";
            worksheet.Cells[1, 2].Value = "Autor";
            worksheet.Cells[1, 3].Value = "Categoria";
            worksheet.Cells[1, 4].Value = "Stock";

            // Fila de ejemplo
            worksheet.Cells[2, 1].Value = "Cien Años de Soledad";
            worksheet.Cells[2, 2].Value = "Gabriel García Márquez";
            worksheet.Cells[2, 3].Value = "Novela";
            worksheet.Cells[2, 4].Value = 10;

            using (var range = worksheet.Cells[1, 1, 1, 4])
            {
                range.Style.Font.Bold = true;
            }

            var fileBytes = package.GetAsByteArray();

            return File(
                fileBytes,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "Plantilla_Carga_Libros.xlsx"
            );
        }
    }

    [Authorize]
    [HttpPost("cargar-excel")]
    public async Task<IActionResult> CargarExcel(IFormFile archivo)
    {
        if (archivo == null || archivo.Length == 0)
            return BadRequest(new { message = "Por favor selecciona un archivo Excel válido." });

        ExcelPackage.License.SetNonCommercialPersonal("BibliotecaSystem");

        int cantidadCargados = 0;

        using (var stream = new MemoryStream())
        {
            await archivo.CopyToAsync(stream);
            using (var package = new ExcelPackage(stream))
            {
                var worksheet = package.Workbook.Worksheets.FirstOrDefault();
                if (worksheet == null || worksheet.Dimension == null)
                    return BadRequest(new { message = "El archivo Excel está vacío." });

                int rowCount = worksheet.Dimension.Rows;

                for (int row = 2; row <= rowCount; row++)
                {
                    var tituloRaw = worksheet.Cells[row, 1].Value?.ToString()?.Trim();
                    if (string.IsNullOrEmpty(tituloRaw)) continue;

                    var autorRaw = worksheet.Cells[row, 2].Value?.ToString()?.Trim() ?? "Desconocido";
                    var categoriaRaw = worksheet.Cells[row, 3].Value?.ToString()?.Trim() ?? "General";
                    int.TryParse(worksheet.Cells[row, 4].Value?.ToString(), out int stock);

                    var libro = new Libro
                    {
                        Id = Guid.NewGuid(),
                        Titulo = LimpiarTexto(tituloRaw),
                        Autor = LimpiarTexto(autorRaw),
                        Categoria = LimpiarTexto(categoriaRaw),
                        Stock = stock > 0 ? stock : 1
                    };

                    _libroRepository.Add(libro);
                    cantidadCargados++;
                }
            }
        }

        if (cantidadCargados > 0)
        {
            return Ok(new { message = $"Se añadieron {cantidadCargados} libros correctamente." });
        }

        return BadRequest(new { message = "No se encontraron filas con datos válidos en el archivo." });
    }

    private string LimpiarTexto(string texto)
    {
        if (string.IsNullOrWhiteSpace(texto)) return string.Empty;

        return string.Join(
            " ",
            texto.Split(
                ' ',
                StringSplitOptions.RemoveEmptyEntries
            )
        ).Trim();
    }
}