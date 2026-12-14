use model::shop::orders::{Order, Orders, OrdersService};
use proto_packet::service::{ServiceError, router};
use std::sync::Arc;

// The orders of the app.
struct Shop;

impl Orders for Shop {
    type Context = ();

    async fn place(&self, _context: &(), request: Order) -> Result<u64, ServiceError> {
        Ok(request.id().unwrap_or_default())
    }
}

#[tokio::main]
async fn main() {
    let app = router(Arc::new(OrdersService::new(Shop)));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}
