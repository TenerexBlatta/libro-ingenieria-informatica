# Hoja de ruta para Forward Deployed Engineer (FDE)

- **Origen:** publicación de @harrycodecraft en Instagram, carrusel de 7 láminas, https://www.instagram.com/p/Dg2mb69GPDv/
- **Publicada:** 2026-12-12. **Consultada:** 2026-12-22 (5.994 me gusta, 1.067 comentarios).
- **Uso:** señal de actualidad. No es una fuente admitida por `PROTOCOLO.md` §2 y no se cita en el libro.

## De qué trata

Propone un plan de 90 días para llegar a ser FDE: alguien que construye, despliega e integra soluciones de IA para clientes reales, además de programar. Las láminas listan temas, sin explicarlos, ordenarlos por semanas ni citar fuentes. La hoja de ruta completa solo se envía a quien comenta «FDE», así que **no está recogida aquí**.

## Temas por categoría

La última columna es una propuesta de ubicación en el libro, no una afirmación de que el capítulo ya trate el tema.

### 1. Ingeniería de software (lámina 2)

| Temas | Capítulo del libro |
|---|---|
| Python, JavaScript y TypeScript, programación orientada a objetos | 6 y 9 |
| Estructuras de datos y algoritmos | 7 y 8 |
| Node.js, FastAPI, API REST | 25 |
| SQL y PostgreSQL, MongoDB, Redis | 13 |
| Autenticación y autorización | 27 |
| Git y GitHub | 23 |
| Pruebas y depuración | 19 y 20 |

### 2. Ingeniería de IA (lámina 3)

| Temas | Capítulo del libro |
|---|---|
| Fundamentos de LLM, transformers y atención, tokenización, embeddings | 14 |
| Ingeniería de prompts, RAG, bases de datos vectoriales | 14 |
| Llamada a funciones y uso de herramientas, agentes de IA | 14 |
| MCP (Model Context Protocol) | Sin mención en los capítulos actuales |
| Ajuste fino (LoRA y QLoRA) | 14 |
| Evaluación, barreras de seguridad (guardrails) y observabilidad de LLM | 14, 20 y 27 |

### 3. Nube y DevOps (lámina 4)

| Temas | Capítulo del libro |
|---|---|
| Fundamentos de AWS, EC2, S3 y Lambda, arquitectura serverless | 23 |
| Docker, Kubernetes, CI/CD, Terraform (infraestructura como código) | 23 |
| Despliegue y escalado, monitorización y registros, Prometheus y Grafana | 23 |
| Redes en la nube | 12 |
| IAM, gestión de secretos, seguridad de la infraestructura | 27 |

### 4. Diseño de sistemas y empresa (lámina 5)

| Temas | Capítulo del libro |
|---|---|
| Diseño de alto nivel (HLD) y de bajo nivel (LLD) | 17 y 18 |
| Microservicios, sistemas distribuidos, arquitectura dirigida por eventos | 18 |
| Colas de mensajes (Kafka y RabbitMQ), escalabilidad y balanceo, caché | 18 |
| Multi-tenancy, fiabilidad y tolerancia a fallos | 18 |
| Diseño y versionado de API, integraciones empresariales | 18 y 25 |
| Diseño y optimización de bases de datos | 13 |
| OAuth 2.0 y SSO | 27 |

### 5. Proyectos prácticos (lámina 6)

| Proyecto | Componentes |
|---|---|
| Aplicación RAG empresarial | Análisis de documentos, búsqueda vectorial, recuperación híbrida, citas de las fuentes |
| Agente de IA integrado con el negocio | Llamada a herramientas, MCP, automatización de flujos, aprobación humana |
| Inteligencia de negocio con IA | SQL desde lenguaje natural, integración con bases de datos, visualización, analítica |
| Atención al cliente con IA | Chatbot, integración con CRM, automatización de tickets, recuperación de conocimiento |
| Automatización con varios agentes | Sistemas multiagente, orquestación, delegación de tareas, evaluación de flujos |
| Plataforma de IA lista para producción | Observabilidad, evaluación y guardrails, caché, autenticación y RBAC, despliegue en la nube |

### 6. Carrera y promoción (láminas 1 y 7, y texto)

- Afirma que FDE será el rol más demandado de 2027.
- Promete preparación para el próximo ciclo de contratación en 90 días.
- Anuncia como extra un recurso de «curso o certificación FDE de Anthropic».
- La portada usa los logotipos de Anthropic y Claude. Nada en la publicación indica que Anthropic la respalde.
- Los comentarios más votados se burlan de lo irreal que es aprender todo eso en el plazo.

## Qué se comprobó

| Afirmación | Resultado |
|---|---|
| Existe el rol | Sí. Liu et al. 2026 lo describen como ingenieros que se integran con el equipo del cliente y responden por el descubrimiento, el diseño, la implementación y la entrega, y sitúan su origen en Palantir. |
| Hay una certificación FDE de Anthropic | Matizable. El anuncio de certificaciones de Claude no nombra ninguna para FDE, y sus exámenes son para miembros de la red de partners. Aparte, Claude Frontier Academy ofrece una residencia de «Frontier Deployed Engineer» por nominación, que termina en una insignia tras un examen práctico. |
| Es el rol más demandado de 2027 | Sin comprobar. La publicación no da fuente. |
| Se aprende en 90 días | Sin respaldo en la publicación. |

Páginas leídas para la certificación: https://claude.com/blog/four-role-based-claude-certifications y https://claude.com/programs/frontier-academy. Son páginas de empresa: sirven para esta nota, no para el libro.

## Laguna de la lista

La lista es casi toda técnica. Liu et al. 2026 ponen el descubrimiento de requisitos con el cliente entre las responsabilidades del rol, y la publicación no le dedica ninguna lámina. Por eso el capítulo 30 parte también de Requisitos (16).

## Fuentes candidatas para el flujo del §5

| Tema | Fuente | Estado |
|---|---|---|
| Rol FDE | Liu et al. 2026, *Can LLM Agents Be Forward-Deployed Engineers?*, https://arxiv.org/abs/2611.03551 | Abierta y leída en parte. Preprint: nivel D, solo complementa. |
| Rol FDE | *The Missing Requirements Layer in Forward Deployed Engineering*, https://ieeexplore.ieee.org/abstract/document/11676690/ | **Sin abrir:** IEEE Xplore rechazó la lectura automática. Es la candidata principal; falta confirmar venue y revisión. |
| MCP | Hou et al. 2025, *Model Context Protocol (MCP): Landscape, Security Threats, and Future Research Directions*, https://arxiv.org/abs/2503.23278 | Resumen leído. Hay versión en ACM (doi 10.1145/3796519), sin abrir. |
| RAG | Fan et al. 2024, *A Survey on RAG Meeting LLMs*, https://arxiv.org/abs/2405.06211 | Resumen leído. Versión larga de un survey aceptado en KDD 2024. |

Para arrancar el capítulo falta al menos una fuente de nivel A o B, o el artículo de IEEE leído por completo.
