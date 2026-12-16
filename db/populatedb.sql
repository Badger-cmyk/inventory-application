INSERT INTO categories (name)
VALUES
    ('Strings'),
    ('Woodwinds'),
    ('Brass'),
    ('Percussion'),
    ('Keyboards');

INSERT INTO instrument_types (name, category_id)
VALUES
    ('Classical Guitar', 1),
    ('Electric Guitar', 1),
    ('Violin', 1),
    ('Cello', 1),
    ('Flute', 2),
    ('Clarinet', 2),
    ('Saxophone', 2),
    ('Trumpet', 3),
    ('Trombone', 3),
    ('French Horn', 3),
    ('Drum Set', 4),
    ('Xylophone', 4),
    ('Digital Piano', 5),
    ('Acoustic Piano', 5),
    ('Synthesizer', 5);

INSERT INTO instruments (name, brand, model, description, price, stock_quantity, instrument_type_id)
VALUES
    ('Classical Guitar', 'Yamaha', 'C40', 'Beginner-friendly nylon-string classical guitar.', 1500.00, 12, 1),
    ('Classical Guitar', 'Cordoba', 'C5', 'Classical guitar with a solid cedar top.', 3200.00, 5, 1),

    ('Electric Guitar', 'Fender', 'Player Stratocaster', 'Versatile electric guitar suitable for multiple musical styles.', 12500.00, 4, 2),
    ('Electric Guitar', 'Squier', 'Affinity Stratocaster', 'Accessible electric guitar with a classic Stratocaster design.', 4800.00, 7, 2),

    ('Violin', 'Yamaha', 'V3SKA', 'Student violin outfit suitable for beginner players.', 4500.00, 6, 3),
    ('Violin', 'Stentor', 'Student II', 'Student violin outfit designed for developing players.', 3800.00, 5, 3),

    ('Cello', 'Yamaha', 'VC5S', 'Student cello suitable for learning and practice.', 12500.00, 2, 4),
    ('Cello', 'Stentor', 'Student II', 'Student cello outfit with a warm acoustic tone.', 9800.00, 3, 4),

    ('Flute', 'Yamaha', 'YFL-222', 'Student concert flute with a nickel silver body.', 6800.00, 3, 5),
    ('Flute', 'Gemeinhardt', '2SP', 'Student flute designed for comfortable playability.', 6200.00, 4, 5),

    ('Clarinet', 'Buffet Crampon', 'E11', 'Wooden student clarinet with a warm, focused sound.', 9500.00, 2, 6),
    ('Clarinet', 'Yamaha', 'YCL-255', 'Student clarinet with a durable ABS resin body.', 7200.00, 4, 6),

    ('Saxophone', 'Yamaha', 'YAS-280', 'Student alto saxophone with comfortable key positioning.', 14500.00, 3, 7),
    ('Saxophone', 'Jean Paul', 'AS-400', 'Student alto saxophone suitable for developing musicians.', 8500.00, 3, 7),

    ('Trumpet', 'Yamaha', 'YTR-2330', 'Student trumpet with a balanced response.', 7200.00, 4, 8),
    ('Trumpet', 'Bach', 'TR300H2', 'Student trumpet designed for reliable performance.', 8900.00, 2, 8),

    ('Trombone', 'Yamaha', 'YSL-354', 'Student tenor trombone with a comfortable playing feel.', 9500.00, 3, 9),
    ('Trombone', 'Bach', 'TB301', 'Student tenor trombone suitable for school and ensemble use.', 11000.00, 2, 9),

    ('French Horn', 'Yamaha', 'YHR-314II', 'Student single French horn.', 16500.00, 2, 10),
    ('French Horn', 'Conn', '8D', 'Professional double French horn.', 42000.00, 1, 10),

    ('Drum Set', 'Pearl', 'Roadshow', 'Five-piece acoustic drum kit for beginner and intermediate drummers.', 11500.00, 2, 11),
    ('Drum Set', 'Yamaha', 'Rydeen', 'Acoustic drum kit suitable for practice and live performance.', 14500.00, 3, 11),

    ('Xylophone', 'Yamaha', 'YX-30G', 'Orchestral xylophone for musical education and performance.', 18500.00, 1, 12),
    ('Xylophone', 'Adams', 'Soloist', 'Professional xylophone designed for orchestral performance.', 32000.00, 1, 12),

    ('Digital Piano', 'Roland', 'FP-30X', 'Portable digital piano with weighted keys.', 18500.00, 5, 13),
    ('Digital Piano', 'Yamaha', 'P-145', 'Compact digital piano with weighted keyboard action.', 14500.00, 4, 13),

    ('Acoustic Piano', 'Yamaha', 'U1', 'Upright acoustic piano suitable for home and studio use.', 85000.00, 1, 14),
    ('Acoustic Piano', 'Kawai', 'K-300', 'Upright acoustic piano with a responsive action.', 92000.00, 1, 14),

    ('Synthesizer', 'Korg', 'Kross 2', 'Versatile synthesizer workstation for live performance and production.', 22000.00, 2, 15),
    ('Synthesizer', 'Roland', 'JUNO-DS61', 'Performance synthesizer with a wide range of sounds.', 19500.00, 3, 15);