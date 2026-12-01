use model::shapes::{Point, Shape, ShapeRef};
use std::error::Error;

fn main() -> Result<(), Box<dyn Error>> {
    // A shape with three corners.
    let shape: Shape = Shape::default()
        .with_name(Some("triangle".to_string()))
        .with_corners(Some(vec![Point::new(0, 0), Point::new(4, 0), Point::new(0, 3)]));

    // Encode it.
    let bytes: Vec<u8> = shape.encode_to_vec()?;

    // Decode it.
    let decoded: Shape = Shape::decode_from_slice(&bytes)?;
    assert_eq!(decoded, shape);

    // Or read a field in place, without decoding the rest.
    let shape_ref: ShapeRef = ShapeRef::new(&bytes)?;
    println!("{}", shape_ref.name().unwrap_or_default());
    Ok(())
}
