<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Анна Кузнецова — Психолог</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary: #2d4a7a;
            --primary-light: #4a6fa5;
            --accent: #6b8fc7;
            --bg-light: #f0f4f8;
            --bg-white: #ffffff;
            --text-dark: #1a2a3a;
            --text-muted: #5a6a7a;
            --gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            --shadow: 0 10px 40px rgba(45, 74, 122, 0.1);
            --shadow-hover: 0 20px 60px rgba(45, 74, 122, 0.2);
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: var(--text-dark);
            background: var(--bg-light);
            overflow-x: hidden;
        }

        /* ===== НАВИГАЦИЯ ===== */
        .navbar {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1000;
            padding: 15px 50px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            transition: all 0.4s ease;
            background: transparent;
        }

        .navbar.scrolled {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            box-shadow: 0 2px 30px rgba(0,0,0,0.1);
            padding: 10px 50px;
        }

        .nav-logo {
            font-size: 1.3rem;
            font-weight: 700;
            color: var(--primary);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .nav-logo svg {
            width: 30px;
            height: 30px;
        }

        .nav-links {
            display: flex;
            gap: 30px;
            list-style: none;
        }

        .nav-links a {
            text-decoration: none;
            color: var(--text-dark);
            font-weight: 500;
            font-size: 0.95rem;
            position: relative;
            transition: color 0.3s;
        }

        .nav-links a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--primary);
            transition: width 0.3s;
        }

        .nav-links a:hover::after {
            width: 100%;
        }

        .nav-links a:hover {
            color: var(--primary);
        }

        .nav-cta {
            background: var(--primary);
            color: white !important;
            padding: 10px 24px;
            border-radius: 25px;
            transition: all 0.3s !important;
        }

        .nav-cta:hover {
            background: var(--primary-light) !important;
            transform: translateY(-2px);
            box-shadow: 0 5px 20px rgba(45, 74, 122, 0.3);
        }

        .nav-cta::after {
            display: none !important;
        }

        /* ===== БЛОК 1: ГЛАВНЫЙ ===== */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            padding: 100px 50px 50px;
            position: relative;
            overflow: hidden;
            background: linear-gradient(135deg, #e8f0fe 0%, #f5f0ff 50%, #e8f4f8 100%);
        }

        .hero-bg-shapes {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            pointer-events: none;
            overflow: hidden;
        }

        .shape {
            position: absolute;
            border-radius: 50%;
            opacity: 0.1;
            animation: float 6s ease-in-out infinite;
        }

        .shape-1 {
            width: 300px;
            height: 300px;
            background: var(--primary);
            top: -100px;
            right: -50px;
            animation-delay: 0s;
        }

        .shape-2 {
            width: 200px;
            height: 200px;
            background: var(--accent);
            bottom: 50px;
            left: -50px;
            animation-delay: 2s;
        }

        .shape-3 {
            width: 150px;
            height: 150px;
            background: #764ba2;
            top: 50%;
            right: 30%;
            animation-delay: 4s;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
        }

        .hero-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
            max-width: 1200px;
            margin: 0 auto;
            width: 100%;
            position: relative;
            z-index: 2;
        }

        .hero-text {
            animation: slideInLeft 1s ease-out;
        }

        @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-50px); }
            to { opacity: 1; transform: translateX(0); }
        }

        .hero-badge {
            display: inline-block;
            background: rgba(45, 74, 122, 0.1);
            color: var(--primary);
            padding: 8px 20px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            margin-bottom: 20px;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .hero-title {
            font-size: 3.5rem;
            font-weight: 800;
            line-height: 1.1;
            margin-bottom: 20px;
            color: var(--text-dark);
        }

        .hero-title span {
            background: var(--gradient);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .hero-subtitle {
            font-size: 1.2rem;
            color: var(--text-muted);
            line-height: 1.6;
            margin-bottom: 30px;
        }

        .hero-buttons {
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
        }

        .btn-primary {
            background: var(--primary);
            color: white;
            padding: 16px 36px;
            border: none;
            border-radius: 30px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 10px;
            position: relative;
            overflow: hidden;
        }

        .btn-primary::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.5s;
        }

        .btn-primary:hover::before {
            left: 100%;
        }

        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 30px rgba(45, 74, 122, 0.4);
        }

        .btn-secondary {
            background: transparent;
            color: var(--primary);
            padding: 16px 36px;
            border: 2px solid var(--primary);
            border-radius: 30px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            text-decoration: none;
            display: inline-flex;
            align-items: center;
            gap: 10px;
        }

        .btn-secondary:hover {
            background: var(--primary);
            color: white;
            transform: translateY(-3px);
        }

        /* Акция */
        .promo-banner {
            margin-top: 30px;
            background: linear-gradient(135deg, #ff6b6b, #ee5a24);
            color: white;
            padding: 15px 25px;
            border-radius: 15px;
            display: flex;
            align-items: center;
            gap: 15px;
            animation: pulse 2s ease-in-out infinite;
            cursor: pointer;
            transition: transform 0.3s;
        }

        .promo-banner:hover {
            transform: scale(1.02);
        }

        @keyframes pulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(238, 90, 36, 0.4); }
            50% { box-shadow: 0 0 0 15px rgba(238, 90, 36, 0); }
        }

        .promo-icon {
            font-size: 1.5rem;
        }

        .promo-text {
            font-size: 0.9rem;
            font-weight: 500;
        }

        .promo-text strong {
            display: block;
            font-size: 1rem;
        }

        .hero-image {
            position: relative;
            animation: slideInRight 1s ease-out;
        }

        @keyframes slideInRight {
            from { opacity: 0; transform: translateX(50px); }
            to { opacity: 1; transform: translateX(0); }
        }

        .hero-image-wrapper {
            position: relative;
            width: 400px;
            height: 500px;
            margin: 0 auto;
        }

        .hero-image-bg {
            position: absolute;
            top: 20px;
            left: 20px;
            right: -20px;
            bottom: -20px;
            background: var(--gradient);
            border-radius: 30px;
            opacity: 0.2;
            animation: morphBg 8s ease-in-out infinite;
        }

        @keyframes morphBg {
            0%, 100% { border-radius: 30px 70px 50px 80px; }
            25% { border-radius: 70px 30px 80px 50px; }
            50% { border-radius: 50px 80px 30px 70px; }
            75% { border-radius: 80px 50px 70px 30px; }
        }

        .hero-photo {
            width: 100%;
            height: 100%;
            object-fit: cover;
            border-radius: 30px;
            position: relative;
            z-index: 2;
            box-shadow: var(--shadow);
        }

        .hero-stats {
            position: absolute;
            bottom: -20px;
            left: -30px;
            background: white;
            padding: 20px 25px;
            border-radius: 20px;
            box-shadow: var(--shadow);
            z-index: 3;
            animation: bounceIn 1s ease-out 0.5s both;
        }

        @keyframes bounceIn {
            0% { opacity: 0; transform: scale(0.5); }
            60% { transform: scale(1.05); }
            100% { opacity: 1; transform: scale(1); }
        }

        .stat-number {
            font-size: 2rem;
            font-weight: 800;
            color: var(--primary);
        }

        .stat-label {
            font-size: 0.8rem;
            color: var(--text-muted);
        }

        .hero-badge-float {
            position: absolute;
            top: 30px;
            right: -20px;
            background: white;
            padding: 15px 20px;
            border-radius: 15px;
            box-shadow: var(--shadow);
            z-index: 3;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: bounceIn 1s ease-out 0.8s both;
        }

        .badge-icon {
            width: 40px;
            height: 40px;
            background: #e8f5e9;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }

        /* ===== БЛОК 2: ОБ ЭКСПЕРТЕ ===== */
        .about {
            padding: 100px 50px;
            background: white;
            position: relative;
        }

        .section-header {
            text-align: center;
            margin-bottom: 60px;
        }

        .section-tag {
            display: inline-block;
            background: rgba(45, 74, 122, 0.1);
            color: var(--primary);
            padding: 8px 20px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
            margin-bottom: 15px;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .section-title {
            font-size: 2.5rem;
            font-weight: 800;
            color: var(--text-dark);
            margin-bottom: 15px;
        }

        .section-subtitle {
            font-size: 1.1rem;
            color: var(--text-muted);
            max-width: 600px;
            margin: 0 auto;
        }

        .about-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            max-width: 1200px;
            margin: 0 auto;
            align-items: center;
        }

        .about-image {
            position: relative;
        }

        .about-img-wrapper {
            position: relative;
            border-radius: 30px;
            overflow: hidden;
            box-shadow: var(--shadow);
        }

        .about-img-wrapper img {
            width: 100%;
            height: 450px;
            object-fit: cover;
            transition: transform 0.5s;
        }

        .about-img-wrapper:hover img {
            transform: scale(1.05);
        }

        .about-experience {
            position: absolute;
            bottom: 30px;
            right: 30px;
            background: var(--primary);
            color: white;
            padding: 20px 30px;
            border-radius: 20px;
            text-align: center;
        }

        .about-experience .number {
            font-size: 2.5rem;
            font-weight: 800;
        }

        .about-experience .label {
            font-size: 0.85rem;
            opacity: 0.9;
        }

        .about-text h3 {
            font-size: 1.8rem;
            margin-bottom: 20px;
            color: var(--text-dark);
        }

        .about-text p {
            color: var(--text-muted);
            line-height: 1.8;
            margin-bottom: 20px;
        }

        .about-features {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-top: 30px;
        }

        .about-feature {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 15px;
            background: var(--bg-light);
            border-radius: 12px;
            transition: all 0.3s;
        }

        .about-feature:hover {
            transform: translateX(5px);
            box-shadow: var(--shadow);
        }

        .feature-icon {
            width: 40px;
            height: 40px;
            background: var(--primary);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.1rem;
            flex-shrink: 0;
        }

        .feature-text {
            font-size: 0.9rem;
            font-weight: 500;
        }

        /* ===== БЛОК 3: УСЛУГИ ===== */
        .services {
            padding: 100px 50px;
            background: var(--bg-light);
        }

        .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            max-width: 1200px;
            margin: 0 auto 60px;
        }

        .service-card {
            background: white;
            border-radius: 24px;
            padding: 40px 30px;
            text-align: center;
            transition: all 0.4s;
            position: relative;
            overflow: hidden;
            cursor: pointer;
        }

        .service-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: var(--gradient);
            transform: scaleX(0);
            transition: transform 0.4s;
        }

        .service-card:hover::before {
            transform: scaleX(1);
        }

        .service-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--shadow-hover);
        }

        .service-icon {
            width: 80px;
            height: 80px;
            background: linear-gradient(135deg, #e8f0fe, #f0e8ff);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            font-size: 2rem;
            transition: all 0.4s;
        }

        .service-card:hover .service-icon {
            transform: scale(1.1) rotate(5deg);
            background: var(--gradient);
        }

        .service-card:hover .service-icon svg {
            filter: brightness(0) invert(1);
        }

        .service-card h3 {
            font-size: 1.2rem;
            margin-bottom: 12px;
            color: var(--text-dark);
        }

        .service-card p {
            color: var(--text-muted);
            font-size: 0.9rem;
            line-height: 1.6;
            margin-bottom: 20px;
        }

        .service-price {
            font-size: 1.3rem;
            font-weight: 700;
            color: var(--primary);
            margin-bottom: 20px;
        }

        .service-btn {
            background: var(--bg-light);
            color: var(--primary);
            border: none;
            padding: 12px 30px;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        }

        .service-btn:hover {
            background: var(--primary);
            color: white;
        }

        /* Календарь записи */
        .booking-section {
            max-width: 900px;
            margin: 0 auto;
            background: white;
            border-radius: 30px;
            padding: 50px;
            box-shadow: var(--shadow);
        }

        .booking-section h3 {
            text-align: center;
            font-size: 1.8rem;
            margin-bottom: 30px;
            color: var(--text-dark);
        }

        .calendar-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
        }

        .calendar {
            background: var(--bg-light);
            border-radius: 20px;
            padding: 25px;
        }

        .calendar-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }

        .calendar-header h4 {
            font-size: 1.1rem;
            color: var(--text-dark);
        }

        .calendar-nav {
            display: flex;
            gap: 10px;
        }

        .calendar-nav button {
            width: 35px;
            height: 35px;
            border: none;
            background: white;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 1rem;
        }

        .calendar-nav button:hover {
            background: var(--primary);
            color: white;
        }

        .calendar-days {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 5px;
            text-align: center;
        }

        .calendar-day-name {
            font-size: 0.75rem;
            color: var(--text-muted);
            font-weight: 600;
            padding: 5px;
        }

        .calendar-day {
            width: 38px;
            height: 38px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.3s;
            margin: 0 auto;
        }

        .calendar-day:hover:not(.disabled) {
            background: var(--primary);
            color: white;
        }

        .calendar-day.selected {
            background: var(--primary);
            color: white;
            font-weight: 700;
        }

        .calendar-day.disabled {
            color: #ccc;
            cursor: not-allowed;
        }

        .calendar-day.today {
            border: 2px solid var(--primary);
            font-weight: 700;
        }

        .time-slots {
            display: flex;
            flex-direction: column;
        }

        .time-slots h4 {
            font-size: 1.1rem;
            margin-bottom: 15px;
            color: var(--text-dark);
        }

        .time-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
        }

        .time-slot {
            padding: 12px;
            text-align: center;
            border: 2px solid var(--bg-light);
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 0.9rem;
            font-weight: 500;
        }

        .time-slot:hover {
            border-color: var(--primary);
            color: var(--primary);
        }

        .time-slot.selected {
            background: var(--primary);
            color: white;
            border-color: var(--primary);
        }

        .time-slot.unavailable {
            opacity: 0.4;
            cursor: not-allowed;
            text-decoration: line-through;
        }

        .booking-form {
            margin-top: 30px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .form-group {
            display: flex;
            flex-direction: column;
        }

        .form-group.full-width {
            grid-column: 1 / -1;
        }

        .form-group label {
            font-size: 0.85rem;
            font-weight: 600;
            margin-bottom: 8px;
            color: var(--text-dark);
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
            padding: 14px 18px;
            border: 2px solid var(--bg-light);
            border-radius: 12px;
            font-size: 0.95rem;
            transition: all 0.3s;
            outline: none;
            font-family: inherit;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 4px rgba(45, 74, 122, 0.1);
        }

        .booking-submit {
            grid-column: 1 / -1;
            background: var(--primary);
            color: white;
            border: none;
            padding: 18px;
            border-radius: 15px;
            font-size: 1.1rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s;
            margin-top: 10px;
        }

        .booking-submit:hover {
            background: var(--primary-light);
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(45, 74, 122, 0.3);
        }

        /* ===== БЛОК 4: ОТЗЫВЫ ===== */
        .reviews {
            padding: 100px 50px;
            background: white;
        }

        .reviews-container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .reviews-slider {
            position: relative;
            overflow: hidden;
            margin-bottom: 60px;
        }

        .reviews-track {
            display: flex;
            transition: transform 0.5s ease;
        }

        .review-card {
            min-width: 100%;
            padding: 0 20px;
        }

        .review-card-inner {
            background: var(--bg-light);
            border-radius: 24px;
            padding: 40px;
            max-width: 700px;
            margin: 0 auto;
            position: relative;
        }

        .review-quote {
            position: absolute;
            top: 20px;
            left: 30px;
            font-size: 4rem;
            color: var(--primary);
            opacity: 0.2;
            font-family: serif;
            line-height: 1;
        }

        .review-stars {
            display: flex;
            gap: 5px;
            margin-bottom: 20px;
        }

        .star {
            color: #ffc107;
            font-size: 1.2rem;
        }

        .review-text {
            font-size: 1.1rem;
            line-height: 1.8;
            color: var(--text-dark);
            margin-bottom: 25px;
            font-style: italic;
        }

        .review-author {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .review-avatar {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--gradient);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 700;
            font-size: 1.2rem;
        }

        .review-author-info h4 {
            font-size: 1rem;
            color: var(--text-dark);
        }

        .review-author-info p {
            font-size: 0.85rem;
            color: var(--text-muted);
        }

        .reviews-nav {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin-top: 30px;
        }

        .reviews-nav button {
            width: 50px;
            height: 50px;
            border: 2px solid var(--primary);
            background: transparent;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
            font-size: 1.2rem;
            color: var(--primary);
        }

        .reviews-nav button:hover {
            background: var(--primary);
            color: white;
        }

        .reviews-dots {
            display: flex;
            justify-content: center;
            gap: 10px;
            margin-top: 20px;
        }

        .dot {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            background: var(--bg-light);
            cursor: pointer;
            transition: all 0.3s;
        }

        .dot.active {
            background: var(--primary);
            width: 30px;
            border-radius: 6px;
        }

        /* Результаты */
        .results-section {
            margin-top: 60px;
        }

        .results-section h3 {
            text-align: center;
            font-size: 1.8rem;
            margin-bottom: 40px;
            color: var(--text-dark);
        }

        .results-timeline {
            position: relative;
            max-width: 800px;
            margin: 0 auto;
        }

        .results-timeline::before {
            content: '';
            position: absolute;
            left: 50%;
            top: 0;
            bottom: 0;
            width: 3px;
            background: var(--bg-light);
            transform: translateX(-50%);
        }

        .result-item {
            display: flex;
            align-items: center;
            margin-bottom: 40px;
            position: relative;
        }

        .result-item:nth-child(odd) {
            flex-direction: row;
        }

        .result-item:nth-child(even) {
            flex-direction: row-reverse;
        }

        .result-content {
            width: 45%;
            background: var(--bg-light);
            padding: 25px;
            border-radius: 20px;
            transition: all 0.3s;
        }

        .result-content:hover {
            transform: translateY(-5px);
            box-shadow: var(--shadow);
        }

        .result-dot {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            width: 20px;
            height: 20px;
            background: var(--primary);
            border-radius: 50%;
            border: 4px solid white;
            box-shadow: 0 0 0 4px var(--bg-light);
            z-index: 2;
        }

        .result-week {
            font-size: 0.8rem;
            color: var(--primary);
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 8px;
        }

        .result-title {
            font-size: 1.1rem;
            font-weight: 700;
            margin-bottom: 8px;
            color: var(--text-dark);
        }

        .result-desc {
            font-size: 0.9rem;
            color: var(--text-muted);
            line-height: 1.6;
        }

        /* ===== МОДАЛЬНОЕ ОКНО ===== */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            backdrop-filter: blur(5px);
            z-index: 10000;
            display: none;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.3s;
        }

        .modal-overlay.active {
            display: flex;
            opacity: 1;
        }

        .modal {
            background: white;
            border-radius: 24px;
            padding: 40px;
            max-width: 500px;
            width: 90%;
            position: relative;
            transform: scale(0.8);
            transition: transform 0.3s;
        }

        .modal-overlay.active .modal {
            transform: scale(1);
        }

        .modal-close {
            position: absolute;
            top: 15px;
            right: 20px;
            width: 35px;
            height: 35px;
            border: none;
            background: var(--bg-light);
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        }

        .modal-close:hover {
            background: #ff4444;
            color: white;
        }

        .modal h3 {
            font-size: 1.5rem;
            margin-bottom: 10px;
        }

        .modal p {
            color: var(--text-muted);
            margin-bottom: 25px;
        }

        .modal .success-icon {
            width: 80px;
            height: 80px;
            background: #e8f5e9;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            font-size: 2.5rem;
        }

        /* ===== СКРОЛЛ-АНИМАЦИИ ===== */
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.8s ease;
        }

        .reveal.visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* ===== ФУТЕР ===== */
        .footer {
            background: var(--primary);
            color: white;
            padding: 60px 50px 30px;
        }

        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 40px;
            margin-bottom: 40px;
        }

        .footer-brand h3 {
            font-size: 1.5rem;
            margin-bottom: 15px;
        }

        .footer-brand p {
            opacity: 0.8;
            line-height: 1.6;
        }

        .footer-links h4 {
            margin-bottom: 20px;
            font-size: 1.1rem;
        }

        .footer-links ul {
            list-style: none;
        }

        .footer-links li {
            margin-bottom: 10px;
        }

        .footer-links a {
            color: white;
            opacity: 0.8;
            text-decoration: none;
            transition: opacity 0.3s;
        }

        .footer-links a:hover {
            opacity: 1;
        }

        .footer-social {
            display: flex;
            gap: 15px;
            margin-top: 20px;
        }

        .footer-social a {
            width: 45px;
            height: 45px;
            background: rgba(255,255,255,0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            text-decoration: none;
            transition: all 0.3s;
            font-size: 1.2rem;
        }

        .footer-social a:hover {
            background: white;
            color: var(--primary);
            transform: translateY(-3px);
        }

        .footer-bottom {
            border-top: 1px solid rgba(255,255,255,0.1);
            padding-top: 20px;
            text-align: center;
            opacity: 0.7;
            font-size: 0.9rem;
        }

        /* ===== АДАПТИВНОСТЬ ===== */
        @media (max-width: 968px) {
            .hero-content {
                grid-template-columns: 1fr;
                text-align: center;
            }

            .hero-title {
                font-size: 2.5rem;
            }

            .hero-buttons {
                justify-content: center;
            }

            .hero-image-wrapper {
                width: 300px;
                height: 380px;
            }

            .about-content {
                grid-template-columns: 1fr;
            }

            .calendar-container {
                grid-template-columns: 1fr;
            }

            .booking-form {
                grid-template-columns: 1fr;
            }

            .results-timeline::before {
                left: 20px;
            }

            .result-item,
            .result-item:nth-child(even) {
                flex-direction: row;
                padding-left: 50px;
            }

            .result-content {
                width: 100%;
            }

            .result-dot {
                left: 20px;
            }

            .footer-content {
                grid-template-columns: 1fr;
            }

            .navbar {
                padding: 15px 20px;
            }

            .nav-links {
                display: none;
            }

            .hero, .about, .services, .reviews {
                padding: 80px 20px;
            }
        }

        /* ===== ЧАТ-ВИДЖЕТ ===== */
        .chat-widget {
            position: fixed;
            bottom: 30px;
            right: 30px;
            z-index: 999;
        }

        .chat-btn {
            width: 60px;
            height: 60px;
            background: var(--primary);
            border-radius: 50%;
            border: none;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 5px 25px rgba(45, 74, 122, 0.4);
            transition: all 0.3s;
            font-size: 1.5rem;
            color: white;
        }

        .chat-btn:hover {
            transform: scale(1.1);
        }

        .chat-popup {
            position: absolute;
            bottom: 75px;
            right: 0;
            width: 320px;
            background: white;
            border-radius: 20px;
            box-shadow: var(--shadow-hover);
            padding: 25px;
            display: none;
            animation: slideUp 0.3s ease;
        }

        .chat-popup.active {
            display: block;
        }

        @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .chat-popup h4 {
            margin-bottom: 10px;
            color: var(--text-dark);
        }

        .chat-popup p {
            font-size: 0.9rem;
            color: var(--text-muted);
            margin-bottom: 15px;
        }

        .chat-options {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .chat-option {
            padding: 12px 18px;
            background: var(--bg-light);
            border: none;
            border-radius: 12px;
            cursor: pointer;
            text-align: left;
            font-size: 0.9rem;
            transition: all 0.3s;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .chat-option:hover {
            background: var(--primary);
            color: white;
        }

        /* Прелоадер */
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: white;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: opacity 0.5s, visibility 0.5s;
        }

        .preloader.hidden {
            opacity: 0;
            visibility: hidden;
        }

        .preloader-spinner {
            width: 50px;
            height: 50px;
            border: 4px solid var(--bg-light);
            border-top-color: var(--primary);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            to { transform: rotate(360deg); }
        }

        /* Счётчики анимация */
        .counter {
            display: inline-block;
        }
    </style>
</head>
<body>
    <!-- Прелоадер -->
    <div class="preloader" id="preloader">
        <div class="preloader-spinner"></div>
    </div>

    <!-- Навигация -->
    <nav class="navbar" id="navbar">
        <a href="#" class="nav-logo">
            <svg viewBox="0 0 30 30" fill="none">
                <circle cx="15" cy="15" r="13" stroke="#2d4a7a" stroke-width="2"/>
                <path d="M10 15c0-2.76 2.24-5 5-5s5 2.24 5 5-2.24 5-5 5" stroke="#2d4a7a" stroke-width="2" stroke-linecap="round"/>
                <circle cx="15" cy="15" r="2" fill="#2d4a7a"/>
            </svg>
            Анна Кузнецова
        </a>
        <ul class="nav-links">
            <li><a href="#hero">Главная</a></li>
            <li><a href="#about">Обо мне</a></li>
            <li><a href="#services">Услуги</a></li>
            <li><a href="#reviews">Отзывы</a></li>
            <li><a href="#booking" class="nav-cta">Записаться</a></li>
        </ul>
    </nav>

    <!-- БЛОК 1: ГЛАВНЫЙ -->
    <section class="hero" id="hero">
        <div class="hero-bg-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="shape shape-3"></div>
        </div>

        <div class="hero-content">
            <div class="hero-text">
                <div class="hero-badge">🧠 Практикующий психолог</div>
                <h1 class="hero-title">Помогу понять себя и <span>создать жизнь</span>, которую хочется жить</h1>
                <p class="hero-subtitle">Бережный подход к вашим переживаниям. Научные методы, проверенные временем. Конфиденциальность и фокус на результате.</p>

                <div class="hero-buttons">
                    <a href="#booking" class="btn-primary">
                        Записаться на консультацию
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                    </a>
                    <a href="#about" class="btn-secondary">Узнать больше</a>
                </div>

                <div class="promo-banner" onclick="showPromo()">
                    <span class="promo-icon">🎁</span>
                    <div class="promo-text">
                        <strong>Первая консультация — скидка 30%</strong>
                        Только до конца января! Нажмите для подробностей
                    </div>
                </div>
            </div>

            <div class="hero-image">
                <div class="hero-image-wrapper">
                    <div class="hero-image-bg"></div>
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&crop=face" alt="Анна Кузнецова" class="hero-photo">

                    <div class="hero-stats">
                        <div class="stat-number"><span class="counter" data-target="500">0</span>+</div>
                        <div class="stat-label">Довольных клиентов</div>
                    </div>

                    <div class="hero-badge-float">
                        <div class="badge-icon">✓</div>
                        <div>
                            <div style="font-weight:700; font-size:0.9rem;">6+ лет</div>
                            <div style="font-size:0.75rem; color:var(--text-muted);">опыта работы</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- БЛОК 2: ОБ ЭКСПЕРТЕ -->
    <section class="about" id="about">
        <div class="section-header reveal">
            <div class="section-tag">Обо мне</div>
            <h2 class="section-title">Ваш проводник к внутренней гармонии</h2>
            <p class="section-subtitle">Профессиональный подход, основанный на науке и эмпатии</p>
        </div>

        <div class="about-content">
            <div class="about-image reveal">
                <div class="about-img-wrapper">
                    <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&h=450&fit=crop" alt="Анна Кузнецова">
                    <div class="about-experience">
                        <div class="number">6+</div>
                        <div class="label">лет практики</div>
                    </div>
                </div>
            </div>

            <div class="about-text reveal">
                <h3>Анна Кузнецова</h3>
                <p>Я практикующий психолог с опытом более 6 лет. Работаю в подходах когнитивно-поведенческой и гуманистической терапии. Постоянно обучаюсь и прохожу супервизии.</p>
                <p>Моя миссия — помочь вам обрести внутреннюю свободу, научиться справляться с трудностями и построить жизнь, которая наполнена смыслом и радостью.</p>

                <div class="about-features">
                    <div class="about-feature">
                        <div class="feature-icon">🛡️</div>
                        <div class="feature-text">Бережность и принятие</div>
                    </div>
                    <div class="about-feature">
                        <div class="feature-icon">🔬</div>
                        <div class="feature-text">Научные методы</div>
                    </div>
                    <div class="about-feature">
                        <div class="feature-icon">🎯</div>
                        <div class="feature-text">Индивидуальный подход</div>
                    </div>
                    <div class="about-feature">
                        <div class="feature-icon">🔒</div>
                        <div class="feature-text">Конфиденциальность</div>
                    </div>
                    <div class="about-feature">
                        <div class="feature-icon">📈</div>
                        <div class="feature-text">Фокус на результате</div>
                    </div>
                    <div class="about-feature">
                        <div class="feature-icon">📚</div>
                        <div class="feature-text">Постоянное обучение</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- БЛОК 3: УСЛУГИ -->
    <section class="services" id="services">
        <div class="section-header reveal">
            <div class="section-tag">Услуги</div>
            <h2 class="section-title">Чем я могу помочь</h2>
            <p class="section-subtitle">Выберите направление работы, которое актуально для вас</p>
        </div>

        <div class="services-grid">
            <div class="service-card reveal" onclick="selectService('individual')">
                <div class="service-icon">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2d4a7a" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                    </svg>
                </div>
                <h3>Индивидуальные консультации</h3>
                <p>Персональная работа с вашими запросами в безопасном пространстве</p>
                <div class="service-price">от 4 500 ₽</div>
                <button class="service-btn">Записаться</button>
            </div>

            <div class="service-card reveal" onclick="selectService('anxiety')">
                <div class="service-icon">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2d4a7a" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                        <line x1="9" y1="9" x2="9.01" y2="9"/>
                        <line x1="15" y1="9" x2="15.01" y2="9"/>
                    </svg>
                </div>
                <h3>Тревога и стресс</h3>
                <p>Научитесь управлять тревогой и находить внутреннее спокойствие</p>
                <div class="service-price">от 4 500 ₽</div>
                <button class="service-btn">Записаться</button>
            </div>

            <div class="service-card reveal" onclick="selectService('relationships')">
                <div class="service-icon">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2d4a7a" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </div>
                <h3>Отношения и самооценка</h3>
                <p>Постройте здоровые отношения и укрепите уверенность в себе</p>
                <div class="service-price">от 5 000 ₽</div>
                <button class="service-btn">Записаться</button>
            </div>

            <div class="service-card reveal" onclick="selectService('crisis')">
                <div class="service-icon">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2d4a7a" stroke-width="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                        <path d="M2 17l10 5 10-5"/>
                        <path d="M2 12l10 5 10-5"/>
                    </svg>
                </div>
                <h3>Кризисы и выгорание</h3>
                <p>Восстановите ресурсы и найдите выход из трудной ситуации</p>
                <div class="service-price">от 5 000 ₽</div>
                <button class="service-btn">Записаться</button>
            </div>

            <div class="service-card reveal" onclick="selectService('teen')">
                <div class="service-icon">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2d4a7a" stroke-width="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                    </svg>
                </div>
                <h3>Подростковая психология</h3>
                <p>Помощь подросткам и их родителям в решении сложных вопросов</p>
                <div class="service-price">от 4 000 ₽</div>
                <button class="service-btn">Записаться</button>
            </div>
        </div>

        <!-- Онлайн-запись с календарём -->
        <div class="booking-section reveal" id="booking">
            <h3>📅 Онлайн-запись на консультацию</h3>

            <div class="calendar-container">
                <div class="calendar">
                    <div class="calendar-header">
                        <h4 id="calendarMonth">Январь 2027</h4>
                        <div class="calendar-nav">
                            <button onclick="changeMonth(-1)">‹</button>
                            <button onclick="changeMonth(1)">›</button>
                        </div>
                    </div>
                    <div class="calendar-days" id="calendarDays">
                        <!-- Заполняется JS -->
                    </div>
                </div>

                <div class="time-slots">
                    <h4>Доступное время</h4>
                    <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:15px;" id="selectedDateText">Выберите дату в календаре</p>
                    <div class="time-grid" id="timeGrid">
                        <div class="time-slot" onclick="selectTime(this)">09:00</div>
                        <div class="time-slot" onclick="selectTime(this)">10:00</div>
                        <div class="time-slot" onclick="selectTime(this)">11:00</div>
                        <div class="time-slot unavailable">12:00</div>
                        <div class="time-slot" onclick="selectTime(this)">14:00</div>
                        <div class="time-slot" onclick="selectTime(this)">15:00</div>
                        <div class="time-slot unavailable">16:00</div>
                        <div class="time-slot" onclick="selectTime(this)">17:00</div>
                        <div class="time-slot" onclick="selectTime(this)">18:00</div>
                    </div>
                </div>
            </div>

            <form class="booking-form" onsubmit="submitBooking(event)">
                <div class="form-group">
                    <label>Ваше имя *</label>
                    <input type="text" placeholder="Введите имя" required>
                </div>
                <div class="form-group">
                    <label>Телефон *</label>
                    <input type="tel" placeholder="+7 (___) ___-__-__" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label>Тип консультации</label>
                    <select>
                        <option>Индивидуальная консультация</option>
                        <option>Тревога и стресс</option>
                        <option>Отношения и самооценка</option>
                        <option>Кризисы и выгорание</option>
                        <option>Подростковая психология</option>
                    </select>
                </div>
                <div class="form-group full-width">
                    <label>Ваш запрос (необязательно)</label>
                    <textarea rows="3" placeholder="Кратко опишите, с чем хотите работать..."></textarea>
                </div>
                <button type="submit" class="booking-submit">✨ Записаться на консультацию</button>
            </form>
        </div>
    </section>

    <!-- БЛОК 4: ОТЗЫВЫ И РЕЗУЛЬТАТЫ -->
    <section class="reviews" id="reviews">
        <div class="section-header reveal">
            <div class="section-tag">Отзывы</div>
            <h2 class="section-title">Что говорят клиенты</h2>
            <p class="section-subtitle">Реальные истории людей, которые прошли этот путь</p>
        </div>

        <div class="reviews-container">
            <div class="reviews-slider reveal">
                <div class="reviews-track" id="reviewsTrack">
                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="review-quote">"</div>
                            <div class="review-stars">
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                            </div>
                            <p class="review-text">После 3 месяцев работы с Анной я наконец-то перестала просыпаться с тревогой. Она помогла мне увидеть паттерны, которые я не замечала годами. Это настоящая трансформация!</p>
                            <div class="review-author">
                                <div class="review-avatar">М</div>
                                <div class="review-author-info">
                                    <h4>Мария, 34 года</h4>
                                    <p>Работа с тревогой • 3 месяца</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="review-quote">"</div>
                            <div class="review-stars">
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                            </div>
                            <p class="review-text">Обратился в момент выгорания на работе. Анна помогла не только восстановиться, но и переосмыслить свои приоритеты. Сейчас я на новой должности и чувствую себя прекрасно.</p>
                            <div class="review-author">
                                <div class="review-avatar">Д</div>
                                <div class="review-author-info">
                                    <h4>Дмитрий, 41 год</h4>
                                    <p>Выгорание • 2 месяца</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="review-quote">"</div>
                            <div class="review-stars">
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                            </div>
                            <p class="review-text">Привела дочь-подростка, которая замкнулась и перестала общаться. Через месяц работы Анна нашла подход, и дочь сама попросила продолжать. Сейчас отношения в семье наладились.</p>
                            <div class="review-author">
                                <div class="review-avatar">Е</div>
                                <div class="review-author-info">
                                    <h4>Елена, 45 лет</h4>
                                    <p>Подростковая психология • 4 месяца</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="review-card">
                        <div class="review-card-inner">
                            <div class="review-quote">"</div>
                            <div class="review-stars">
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                                <span class="star">★</span>
                            </div>
                            <p class="review-text">Работали над самооценкой и страхом близости. Анна создаёт невероятно безопасное пространство. Я научилась быть уязвимой и это изменило все мои отношения к лучшему.</p>
                            <div class="review-author">
                                <div class="review-avatar">А</div>
                                <div class="review-author-info">
                                    <h4>Анна, 28 лет</h4>
                                    <p>Отношения и самооценка • 5 месяцев</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="reviews-nav">
                <button onclick="changeReview(-1)">‹</button>
                <button onclick="changeReview(1)">›</button>
            </div>
            <div class="reviews-dots" id="reviewsDots">
                <div class="dot active" onclick="goToReview(0)"></div>
                <div class="dot" onclick="goToReview(1)"></div>
                <div class="dot" onclick="goToReview(2)"></div>
                <div class="dot" onclick="goToReview(3)"></div>
            </div>

            <!-- Результаты от А до Я -->
            <div class="results-section reveal">
                <h3>🗺️ Путь трансформации: от А до Я</h3>
                <div class="results-timeline">
                    <div class="result-item">
                        <div class="result-content">
                            <div class="result-week">Неделя 1-2</div>
                            <div class="result-title">Знакомство и диагностика</div>
                            <div class="result-desc">Определяем ваш запрос, собираем анамнез, ставим цели терапии. Вы чувствуете себя услышанным.</div>
                        </div>
                        <div class="result-dot"></div>
                    </div>

                    <div class="result-item">
                        <div class="result-content">
                            <div class="result-week">Неделя 3-4</div>
                            <div class="result-title">Осознание паттернов</div>
                            <div class="result-desc">Выявляем деструктивные модели мышления и поведения. Начинаете видеть связи между мыслями и эмоциями.</div>
                        </div>
                        <div class="result-dot"></div>
                    </div>

                    <div class="result-item">
                        <div class="result-content">
                            <div class="result-week">Месяц 2</div>
                            <div class="result-title">Работа с убеждениями</div>
                            <div class="result-desc">Трансформируем ограничивающие убеждения. Осваиваете техники саморегуляции и копинг-стратегии.</div>
                        </div>
                        <div class="result-dot"></div>
                    </div>

                    <div class="result-item">
                        <div class="result-content">
                            <div class="result-week">Месяц 3</div>
                            <div class="result-title">Новые навыки</div>
                            <div class="result-desc">Закрепляете новые поведенческие паттерны. Замечаете первые устойчивые изменения в жизни.</div>
                        </div>
                        <div class="result-dot"></div>
                    </div>

                    <div class="result-item">
                        <div class="result-content">
                            <div class="result-week">Месяц 4-6</div>
                            <div class="result-title">Трансформация</div>
                            <div class="result-desc">Глубинные изменения. Новые отношения с собой и миром. Уверенность и внутренняя опора.</div>
                        </div>
                        <div class="result-dot"></div>
                    </div>

                    <div class="result-item">
                        <div class="result-content">
                            <div class="result-week">Результат</div>
                            <div class="result-title">🌟 Новая жизнь</div>
                            <div class="result-desc">Вы живёте в согласии с собой. Справляетесь с трудностями самостоятельно. Чувствуете радость и смысл.</div>
                        </div>
                        <div class="result-dot"></div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Футер -->
    <footer class="footer">
        <div class="footer-content">
            <div class="footer-brand">
                <h3>Анна Кузнецова</h3>
                <p>Практикующий психолог. Помогаю людям обрести внутреннюю гармонию и построить жизнь, которую они хотят жить.</p>
                <div class="footer-social">
                    <a href="#" title="WhatsApp">💬</a>
                    <a href="#" title="Telegram">✈️</a>
                    <a href="#" title="Instagram">📷</a>
                    <a href="#" title="Email">✉️</a>
                </div>
            </div>
            <div class="footer-links">
                <h4>Навигация</h4>
                <ul>
                    <li><a href="#hero">Главная</a></li>
                    <li><a href="#about">Обо мне</a></li>
                    <li><a href="#services">Услуги</a></li>
                    <li><a href="#reviews">Отзывы</a></li>
                </ul>
            </div>
            <div class="footer-links">
                <h4>Контакты</h4>
                <ul>
                    <li><a href="#">+7 (999) 123-45-67</a></li>
                    <li><a href="#">anna@psychologist.ru</a></li>
                    <li><a href="#">Москва, онлайн</a></li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            © 2027 Анна Кузнецова. Все права защищены.
        </div>
    </footer>

    <!-- Чат-виджет -->
    <div class="chat-widget">
        <div class="chat-popup" id="chatPopup">
            <h4>👋 Здравствуйте!</h4>
            <p>Чем могу помочь? Выберите удобный способ связи:</p>
            <div class="chat-options">
                <button class="chat-option" onclick="openWhatsApp()">💬 Написать в WhatsApp</button>
                <button class="chat-option" onclick="openTelegram()">✈️ Написать в Telegram</button>
                <button class="chat-option" onclick="scrollToBooking()">📅 Записаться онлайн</button>
            </div>
        </div>
        <button class="chat-btn" onclick="toggleChat()">💬</button>
    </div>

    <!-- Модальное окно успеха -->
    <div class="modal-overlay" id="successModal">
        <div class="modal">
            <button class="modal-close" onclick="closeModal()">✕</button>
            <div class="success-icon">✅</div>
            <h3 style="text-align:center;">Заявка отправлена!</h3>
            <p style="text-align:center;">Я свяжусь с вами в течение 2 часов для подтверждения записи. Проверьте вашу почту и телефон.</p>
            <button class="btn-primary" style="width:100%; justify-content:center;" onclick="closeModal()">Отлично!</button>
        </div>
    </div>

    <!-- Модальное окно акции -->
    <div class="modal-overlay" id="promoModal">
        <div class="modal">
            <button class="modal-close" onclick="closePromoModal()">✕</button>
            <div class="success-icon" style="background:#fff3e0;">🎁</div>
            <h3 style="text-align:center;">Скидка 30% на первую консультацию!</h3>
            <p style="text-align:center;">Только до 31 января 2027 года. Первая индивидуальная консультация вместо 4 500 ₽ — всего <strong>3 150 ₽</strong>. Количество мест ограничено!</p>
            <button class="btn-primary" style="width:100%; justify-content:center;" onclick="closePromoModal(); scrollToBooking();">Записаться со скидкой</button>
        </div>
    </div>

    <script>
        // ===== ПРЕЛОАДЕР =====
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('preloader').classList.add('hidden');
            }, 800);
        });

        // ===== НАВИГАЦИЯ ПРИ СКРОЛЛЕ =====
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // ===== СКРОЛЛ-АНИМАЦИИ =====
        const revealElements = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));

        // ===== СЧЁТЧИКИ =====
        const counters = document.querySelectorAll('.counter');
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.target);
                    let current = 0;
                    const increment = target / 60;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target;
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current);
                        }
                    }, 30);
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(c => counterObserver.observe(c));

        // ===== КАЛЕНДАРЬ =====
        let currentMonth = 0; // Январь 2027
        let currentYear = 2027;
        let selectedDate = null;
        let selectedTime = null;

        const monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
            'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
        const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

        function renderCalendar() {
            const container = document.getElementById('calendarDays');
            container.innerHTML = '';

            document.getElementById('calendarMonth').textContent = `${monthNames[currentMonth]} ${currentYear}`;

            // Дни недели
            dayNames.forEach(day => {
                const el = document.createElement('div');
                el.className = 'calendar-day-name';
                el.textContent = day;
                container.appendChild(el);
            });

            const firstDay = new Date(currentYear, currentMonth, 1);
            let startDay = firstDay.getDay();
            if (startDay === 0) startDay = 7;
            startDay--;

            const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
            const today = new Date();

            // Пустые ячейки
            for (let i = 0; i < startDay; i++) {
                const el = document.createElement('div');
                container.appendChild(el);
            }

            // Дни
            for (let day = 1; day <= daysInMonth; day++) {
                const el = document.createElement('div');
                el.className = 'calendar-day';
                el.textContent = day;

                const date = new Date(currentYear, currentMonth, day);
                const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                const isSunday = date.getDay() === 0;
                const isToday = date.toDateString() === today.toDateString();

                if (isPast || isSunday) {
                    el.classList.add('disabled');
                } else {
                    el.onclick = () => selectDate(el, day);
                }

                if (isToday) el.classList.add('today');
                if (selectedDate && selectedDate.day === day && selectedDate.month === currentMonth && selectedDate.year === currentYear) {
                    el.classList.add('selected');
                }

                container.appendChild(el);
            }
        }

        function changeMonth(dir) {
            currentMonth += dir;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            } else if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        }

        function selectDate(el, day) {
            document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
            el.classList.add('selected');
            selectedDate = { day, month: currentMonth, year: currentYear };
            document.getElementById('selectedDateText').textContent =
                `Выбрано: ${day} ${monthNames[currentMonth]} ${currentYear}`;
        }

        function selectTime(el) {
            if (el.classList.contains('unavailable')) return;
            document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
            el.classList.add('selected');
            selectedTime = el.textContent;
        }

        renderCalendar();

        // ===== ОТПРАВКА ФОРМЫ =====
        function submitBooking(e) {
            e.preventDefault();
            if (!selectedDate) {
                alert('Пожалуйста, выберите дату в календаре');
                return;
            }
            if (!selectedTime) {
                alert('Пожалуйста, выберите время');
                return;
            }
            document.getElementById('successModal').classList.add('active');
        }

        // ===== МОДАЛЬНЫЕ ОКНА =====
        function closeModal() {
            document.getElementById('successModal').classList.remove('active');
        }

        function showPromo() {
            document.getElementById('promoModal').classList.add('active');
        }

        function closePromoModal() {
            document.getElementById('promoModal').classList.remove('active');
        }

        // ===== СЛАЙДЕР ОТЗЫВОВ =====
        let currentReview = 0;
        const totalReviews = 4;

        function changeReview(dir) {
            currentReview += dir;
            if (currentReview < 0) currentReview = totalReviews - 1;
            if (currentReview >= totalReviews) currentReview = 0;
            updateReviewSlider();
        }

        function goToReview(index) {
            currentReview = index;
            updateReviewSlider();
        }

        function updateReviewSlider() {
            const track = document.getElementById('reviewsTrack');
            track.style.transform = `translateX(-${currentReview * 100}%)`;

            document.querySelectorAll('.dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === currentReview);
            });
        }

        // Автопрокрутка отзывов
        setInterval(() => {
            changeReview(1);
        }, 5000);

        // ===== ЧАТ-ВИДЖЕТ =====
        function toggleChat() {
            document.getElementById('chatPopup').classList.toggle('active');
        }

        function openWhatsApp() {
            alert('Открываем WhatsApp... (в реальном проекте здесь будет ссылка wa.me/...)');
        }

        function openTelegram() {
            alert('Открываем Telegram... (в реальном проекте здесь будет ссылка t.me/...)');
        }

        function scrollToBooking() {
            document.getElementById('chatPopup').classList.remove('active');
            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        }

        // ===== ВЫБОР УСЛУГИ =====
        function selectService(type) {
            document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
            const select = document.querySelector('.booking-form select');
            const serviceMap = {
                'individual': 0,
                'anxiety': 1,
                'relationships': 2,
                'crisis': 3,
                'teen': 4
            };
            if (select && serviceMap[type] !== undefined) {
                select.selectedIndex = serviceMap[type];
            }
        }

        // ===== ПАРАЛЛАКС ЭФФЕКТ =====
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const shapes = document.querySelectorAll('.shape');
            shapes.forEach((shape, i) => {
                const speed = (i + 1) * 0.05;
                shape.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });

        // Закрытие модалок по клику на оверлей
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    overlay.classList.remove('active');
                }
            });
        });
    </script>
</body>
</html>
