use model::shop::orders::{Color, Label, LabelBuf, LabelMut, LabelRef};
use std::error::Error;

fn main() -> Result<(), Box<dyn Error>> {
    let label: Label = Label::new("sale".to_string(), Some(Color::Red));
    let mut bytes: Vec<u8> = label.encode_to_vec()?;

    // Read a field in place.
    let label_ref: LabelRef = LabelRef::new(&bytes)?;
    assert_eq!(label_ref.text(), "sale");

    // Set a field of the header in place.
    let mut label_mut: LabelMut = LabelMut::new(&mut bytes)?;
    label_mut.set_color(Some(Color::Green));

    // Set any field of owned bytes, which can change their size.
    let mut buf: LabelBuf = LabelBuf::new(bytes)?;
    buf.set_text("clearance")?;
    assert_eq!(buf.decode(), Label::new("clearance".to_string(), Some(Color::Green)));
    Ok(())
}
