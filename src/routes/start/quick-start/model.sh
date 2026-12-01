cargo new --lib model
rm model/src/lib.rs
packet compile schema model/src
cargo add --manifest-path model/Cargo.toml proto-packet
