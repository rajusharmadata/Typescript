// Enums and literal types restrict a value to a known set.
enum OrderStatus { Booked, Cutting, Stitching, Ready, Delivered }
type Role = "admin" | "customer";
const status: OrderStatus = OrderStatus.Stitching;
const role: Role = "customer";
console.log(OrderStatus[status], role);
