//using Microsoft.AspNetCore.Mvc;
//using TodoListAPI.Models;

//namespace TodoListAPI.Controllers
//{
//    [ApiController]
//    [Route("api/[controller]")]
//    public class TodoController : ControllerBase
//    {
//        //private readonly AppContext _context;

//        private static readonly List<Models.Todo> todo = new()
//        {
//            new Models.Todo { Id = 1, Title = "Học ASP.NET Core", IsCompleted = false },
//            new Models.Todo { Id = 2, Title = "Làm bài tập C++", IsCompleted = true }
//        };

//        [HttpGet]
//        public ActionResult<IEnumerable<Models.Todo>> GetAll()
//        {
//            return Ok(todo);
//        }

//        [HttpGet("{id}")]
//        public ActionResult<Models.Todo> GetById(int id)
//        {
//            var item = todo.FirstOrDefault(x=> x.Id == id);
//            if(item == null)
//            {
//                return NotFound();
//            }
//            return Ok(item);
//        }

//        [HttpPost]
//        public ActionResult<Models.Todo> Create(Models.Todo newItem)
//        {
//// duyệt từng phần tử công việc trong danh sách todo để tìm ra Id lớn nhất rồi cộng thêm 1 để tạo Id mới
//            newItem.Id = todo.Count > 0 ? todo.Max(x => x.Id) + 1 : 1;
//            todo.Add(newItem);
//            return CreatedAtAction(
//                nameof(GetById),  //string actionName: tên của action mà client có thể gọi để lấy resource vừa tạo,
//                                  //muốn tham chiếu đến (build link)
//                new { id = newItem.Id },  // Route Value: tham số để tạo link (id) - dùng cho URL
//                                          // (anonymous object) truyền các tham số vào Route   
//                newItem); // Json trả về trong Body 
//        }
//        // Cập nhật công việc
//        [HttpPut("{id}")]
//        public ActionResult<Todo> Update(int id, Todo updatedItem)
//        {
//            var existing = todo.FirstOrDefault(x => x.Id == id);
//            if (existing == null) return NotFound();

//            existing.Title = updatedItem.Title;
//            existing.IsCompleted = updatedItem.IsCompleted;

//            return Ok(existing);
//        }

//        // Xóa công việc
//        [HttpDelete("{id}")]
//        public ActionResult Delete(int id)
//        {
//            var existing = todo.FirstOrDefault(x => x.Id == id);
//            if (existing == null) return NotFound();

//            todo.Remove(existing);
//            return NoContent();
//        }

//        // Đánh dấu hoàn thành / chưa hoàn thành
//        [HttpPatch("{id}/toggle")]
//        public ActionResult<Todo> ToggleCompleted(int id)
//        {
//            var existing = todo.FirstOrDefault(x => x.Id == id);
//            if (existing == null) return NotFound();

//            existing.IsCompleted = !existing.IsCompleted;
//            return Ok(existing);
//        }
//    }
//}



//using Microsoft.AspNetCore.Mvc;
//using Microsoft.EntityFrameworkCore;
//using TodoListAPI.Data;
//using TodoListAPI.Models;

//namespace TodoListAPI.Controllers
//{
//    [ApiController]
//    [Route("api/[controller]")]
//    public class TodoController : ControllerBase
//    {
//        private readonly AppDbContext _context;

//        public TodoController(AppDbContext context)
//        {
//            _context = context;
//        }

//        // GET: api/todo
//        [HttpGet]
//        public async Task<ActionResult<IEnumerable<Todo>>> GetAll()
//        {
//            return Ok(await _context.TodoItems.ToListAsync());
//        }

//        // GET: api/todo/1
//        [HttpGet("{id}")]
//        public async Task<ActionResult<Todo>> GetById(int id)
//        {
//            var todo = await _context.TodoItems.FindAsync(id);
//            if (todo == null) return NotFound();
//            return Ok(todo);
//        }

//        // POST: api/todo
//        [HttpPost]
//        public async Task<ActionResult<Todo>> Create(Todo newItem)
//        {
//            newItem.UserId = 1;

//            _context.TodoItems.Add(newItem);
//            await _context.SaveChangesAsync();
//            return CreatedAtAction(nameof(GetById), new { id = newItem.Id }, newItem);
//        }

//        // PUT: api/todo/1
//        [HttpPut("{id}")]
//        public async Task<ActionResult<Todo>> Update(int id, Todo updatedItem)
//        {
//            var existing = await _context.TodoItems.FindAsync(id);
//            if (existing == null) return NotFound();

//            existing.Title = updatedItem.Title;
//            existing.IsCompleted = updatedItem.IsCompleted;

//            await _context.SaveChangesAsync();
//            return Ok(existing);
//        }

//        // DELETE: api/todo/1
//        [HttpDelete("{id}")]
//        public async Task<ActionResult> Delete(int id)
//        {
//            var existing = await _context.TodoItems.FindAsync(id);
//            if (existing == null) return NotFound();

//            _context.TodoItems.Remove(existing);
//            await _context.SaveChangesAsync();
//            return NoContent();
//        }

//        // PATCH: api/todo/1/toggle
//        [HttpPatch("{id}/toggle")]
//        public async Task<ActionResult<Todo>> ToggleCompleted(int id)
//        {
//            var existing = await _context.TodoItems.FindAsync(id);
//            if (existing == null) return NotFound();

//            existing.IsCompleted = !existing.IsCompleted;
//            await _context.SaveChangesAsync();
//            return Ok(existing);
//        }
//    }
//}



using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TodoListAPI.Data;
using TodoListAPI.Models;

namespace TodoListAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize] 
    public class TodoController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TodoController(AppDbContext context)
        {
            _context = context;
        }

        // Lấy userId từ token
        private int GetUserId() => int.Parse(User.FindFirst("id")?.Value ?? "0");

        // GET tất cả công việc của user đang login
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Todo>>> GetAll()
        {
            var userId = GetUserId();
            var todos = await _context.TodoItems
                                      .Where(t => t.UserId == userId)
                                      .ToListAsync();
            return Ok(todos);
        }

        // POST thêm công việc mới, tự gán UserId từ token
        [HttpPost]
        public async Task<ActionResult<Todo>> Create(Todo newItem)
        {
            var userId = GetUserId();
            newItem.UserId = userId; // tự động gán
            _context.TodoItems.Add(newItem);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = newItem.Id }, newItem);
        }

        // PUT sửa công việc, chỉ sửa của chính user
        [HttpPut("{id}")]
        public async Task<ActionResult<Todo>> Update(int id, Todo updatedItem)
        {
            var userId = GetUserId();
            var todo = await _context.TodoItems
                                     .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (todo == null) return NotFound();

            todo.Title = updatedItem.Title;
            todo.IsCompleted = updatedItem.IsCompleted;
            await _context.SaveChangesAsync();
            return Ok(todo);
        }

        // DELETE công việc, chỉ xóa của chính user
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var todo = await _context.TodoItems
                                     .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (todo == null) return NotFound();

            _context.TodoItems.Remove(todo);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // PATCH toggle công việc, chỉ toggle của chính user
        [HttpPatch("{id}/toggle")]
        public async Task<ActionResult<Todo>> ToggleCompleted(int id)
        {
            var userId = GetUserId();
            var todo = await _context.TodoItems
                                     .FirstOrDefaultAsync(t => t.Id == id && t.UserId == userId);
            if (todo == null) return NotFound();

            todo.IsCompleted = !todo.IsCompleted;
            await _context.SaveChangesAsync();
            return Ok(todo);
        }
    }
}
