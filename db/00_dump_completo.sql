--
-- PostgreSQL database dump
--

\restrict Eia9f1avJeJyafGdTeBcAId9b1axraNnJpT1QFrras8D8wdJqKrg8Fq16JM7BXw

-- Dumped from database version 18.4
-- Dumped by pg_dump version 18.4

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: dawa; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA dawa;


ALTER SCHEMA dawa OWNER TO arturo_dawa;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: tb_asignatura; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_asignatura (
    asi_id integer NOT NULL,
    asi_codigo character varying(20) NOT NULL,
    asi_name character varying(150) NOT NULL,
    asi_nivel integer DEFAULT 1 NOT NULL,
    asi_carrera_id integer NOT NULL,
    asi_state boolean DEFAULT true NOT NULL,
    asi_created_by character varying(50),
    asi_created_date timestamp without time zone DEFAULT now() NOT NULL,
    asi_modified_by character varying(50),
    asi_modified_date timestamp without time zone,
    asi_deleted_by character varying(50),
    asi_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_asignatura OWNER TO arturo_dawa;

--
-- Name: tb_asignatura_asi_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_asignatura_asi_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_asignatura_asi_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_asignatura_asi_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_asignatura_asi_id_seq OWNED BY dawa.tb_asignatura.asi_id;


--
-- Name: tb_auditoria_acceso; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_auditoria_acceso (
    aud_id integer NOT NULL,
    aud_usuario character varying(50),
    aud_accion character varying(50) NOT NULL,
    aud_exitoso boolean DEFAULT true NOT NULL,
    aud_detalle character varying(300),
    aud_fecha timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE dawa.tb_auditoria_acceso OWNER TO arturo_dawa;

--
-- Name: tb_auditoria_acceso_aud_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_auditoria_acceso_aud_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_auditoria_acceso_aud_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_auditoria_acceso_aud_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_auditoria_acceso_aud_id_seq OWNED BY dawa.tb_auditoria_acceso.aud_id;


--
-- Name: tb_bitacora; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_bitacora (
    bit_id integer NOT NULL,
    bit_tutoria_id integer NOT NULL,
    bit_observaciones character varying(800) NOT NULL,
    bit_recomendaciones character varying(800),
    bit_requiere_seguimiento boolean DEFAULT false NOT NULL,
    bit_state boolean DEFAULT true NOT NULL,
    bit_created_by character varying(50),
    bit_created_date timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE dawa.tb_bitacora OWNER TO arturo_dawa;

--
-- Name: tb_bitacora_bit_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_bitacora_bit_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_bitacora_bit_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_bitacora_bit_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_bitacora_bit_id_seq OWNED BY dawa.tb_bitacora.bit_id;


--
-- Name: tb_carrera; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_carrera (
    car_id integer NOT NULL,
    car_name character varying(150) NOT NULL,
    car_description character varying(300),
    car_facultad_id integer NOT NULL,
    car_state boolean DEFAULT true NOT NULL,
    car_created_by character varying(50),
    car_created_date timestamp without time zone DEFAULT now() NOT NULL,
    car_modified_by character varying(50),
    car_modified_date timestamp without time zone,
    car_deleted_by character varying(50),
    car_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_carrera OWNER TO arturo_dawa;

--
-- Name: tb_carrera_car_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_carrera_car_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_carrera_car_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_carrera_car_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_carrera_car_id_seq OWNED BY dawa.tb_carrera.car_id;


--
-- Name: tb_chat; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_chat (
    chat_id integer NOT NULL,
    chat_estudiante_id integer NOT NULL,
    chat_titulo character varying(150) DEFAULT 'Nuevo chat'::character varying NOT NULL,
    chat_fecha_creacion timestamp without time zone DEFAULT now() NOT NULL,
    chat_fecha_actualizacion timestamp without time zone DEFAULT now() NOT NULL,
    chat_estado boolean DEFAULT true NOT NULL
);


ALTER TABLE dawa.tb_chat OWNER TO arturo_dawa;

--
-- Name: tb_chat_chat_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_chat_chat_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_chat_chat_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_chat_chat_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_chat_chat_id_seq OWNED BY dawa.tb_chat.chat_id;


--
-- Name: tb_chat_mensaje; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_chat_mensaje (
    mensaje_id integer NOT NULL,
    mensaje_chat_id integer NOT NULL,
    mensaje_rol character varying(20) NOT NULL,
    mensaje_contenido text NOT NULL,
    mensaje_fecha timestamp without time zone DEFAULT now() NOT NULL,
    CONSTRAINT tb_chat_mensaje_mensaje_rol_check CHECK (((mensaje_rol)::text = ANY ((ARRAY['user'::character varying, 'bot'::character varying])::text[])))
);


ALTER TABLE dawa.tb_chat_mensaje OWNER TO arturo_dawa;

--
-- Name: tb_chat_mensaje_mensaje_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_chat_mensaje_mensaje_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_chat_mensaje_mensaje_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_chat_mensaje_mensaje_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_chat_mensaje_mensaje_id_seq OWNED BY dawa.tb_chat_mensaje.mensaje_id;


--
-- Name: tb_conocimiento_ia; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_conocimiento_ia (
    con_id integer NOT NULL,
    con_tipo character varying(50) NOT NULL,
    con_titulo character varying(200) NOT NULL,
    con_pregunta text,
    con_respuesta text NOT NULL,
    con_palabras_clave text,
    con_fuente character varying(200),
    con_state boolean DEFAULT true NOT NULL,
    con_created_by character varying(50),
    con_created_date timestamp without time zone DEFAULT now() NOT NULL,
    con_modified_by character varying(50),
    con_modified_date timestamp without time zone,
    con_deleted_by character varying(50),
    con_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_conocimiento_ia OWNER TO arturo_dawa;

--
-- Name: tb_conocimiento_ia_con_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_conocimiento_ia_con_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_conocimiento_ia_con_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_conocimiento_ia_con_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_conocimiento_ia_con_id_seq OWNED BY dawa.tb_conocimiento_ia.con_id;


--
-- Name: tb_docente; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_docente (
    doc_id integer NOT NULL,
    doc_cedula character varying(15) NOT NULL,
    doc_nombres character varying(100) NOT NULL,
    doc_apellidos character varying(100) NOT NULL,
    doc_correo character varying(150) NOT NULL,
    doc_telefono character varying(20),
    doc_user_id integer,
    doc_state boolean DEFAULT true NOT NULL,
    doc_created_by character varying(50),
    doc_created_date timestamp without time zone DEFAULT now() NOT NULL,
    doc_modified_by character varying(50),
    doc_modified_date timestamp without time zone,
    doc_deleted_by character varying(50),
    doc_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_docente OWNER TO arturo_dawa;

--
-- Name: tb_docente_doc_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_docente_doc_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_docente_doc_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_docente_doc_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_docente_doc_id_seq OWNED BY dawa.tb_docente.doc_id;


--
-- Name: tb_estudiante; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_estudiante (
    est_id integer NOT NULL,
    est_cedula character varying(15) NOT NULL,
    est_nombres character varying(100) NOT NULL,
    est_apellidos character varying(100) NOT NULL,
    est_correo character varying(150) NOT NULL,
    est_telefono character varying(20),
    est_nivel integer DEFAULT 1,
    est_carrera_id integer NOT NULL,
    est_user_id integer,
    est_state boolean DEFAULT true NOT NULL,
    est_created_by character varying(50),
    est_created_date timestamp without time zone DEFAULT now() NOT NULL,
    est_modified_by character varying(50),
    est_modified_date timestamp without time zone,
    est_deleted_by character varying(50),
    est_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_estudiante OWNER TO arturo_dawa;

--
-- Name: tb_estudiante_est_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_estudiante_est_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_estudiante_est_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_estudiante_est_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_estudiante_est_id_seq OWNED BY dawa.tb_estudiante.est_id;


--
-- Name: tb_facultad; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_facultad (
    fac_id integer NOT NULL,
    fac_name character varying(150) NOT NULL,
    fac_description character varying(300),
    fac_state boolean DEFAULT true NOT NULL,
    fac_created_by character varying(50),
    fac_created_date timestamp without time zone DEFAULT now() NOT NULL,
    fac_modified_by character varying(50),
    fac_modified_date timestamp without time zone,
    fac_deleted_by character varying(50),
    fac_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_facultad OWNER TO arturo_dawa;

--
-- Name: tb_facultad_fac_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_facultad_fac_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_facultad_fac_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_facultad_fac_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_facultad_fac_id_seq OWNED BY dawa.tb_facultad.fac_id;


--
-- Name: tb_horario; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_horario (
    hor_id integer NOT NULL,
    hor_docente_id integer NOT NULL,
    hor_periodo_id integer,
    hor_dia_semana integer,
    hor_hora_inicio time without time zone NOT NULL,
    hor_hora_fin time without time zone NOT NULL,
    hor_modalidad character varying(20) DEFAULT 'PRESENCIAL'::character varying NOT NULL,
    hor_state boolean DEFAULT true NOT NULL,
    hor_created_by character varying(50),
    hor_created_date timestamp without time zone DEFAULT now() NOT NULL,
    hor_modified_by character varying(50),
    hor_modified_date timestamp without time zone,
    hor_deleted_by character varying(50),
    hor_deleted_date timestamp without time zone,
    hor_asignatura_id integer,
    hor_fecha date,
    hor_ocupado boolean DEFAULT false NOT NULL,
    CONSTRAINT tb_horario_hor_dia_semana_check CHECK (((hor_dia_semana >= 1) AND (hor_dia_semana <= 7)))
);


ALTER TABLE dawa.tb_horario OWNER TO arturo_dawa;

--
-- Name: tb_horario_hor_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_horario_hor_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_horario_hor_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_horario_hor_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_horario_hor_id_seq OWNED BY dawa.tb_horario.hor_id;


--
-- Name: tb_notificacion; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_notificacion (
    not_id integer NOT NULL,
    not_user_id integer NOT NULL,
    not_titulo character varying(150) NOT NULL,
    not_mensaje character varying(500) NOT NULL,
    not_leida boolean DEFAULT false NOT NULL,
    not_state boolean DEFAULT true NOT NULL,
    not_fecha timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE dawa.tb_notificacion OWNER TO arturo_dawa;

--
-- Name: tb_notificacion_not_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_notificacion_not_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_notificacion_not_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_notificacion_not_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_notificacion_not_id_seq OWNED BY dawa.tb_notificacion.not_id;


--
-- Name: tb_paralelo; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_paralelo (
    par_id integer NOT NULL,
    par_name character varying(20) NOT NULL,
    par_asignatura_id integer NOT NULL,
    par_periodo_id integer NOT NULL,
    par_docente_id integer NOT NULL,
    par_state boolean DEFAULT true NOT NULL,
    par_created_by character varying(50),
    par_created_date timestamp without time zone DEFAULT now() NOT NULL,
    par_modified_by character varying(50),
    par_modified_date timestamp without time zone,
    par_deleted_by character varying(50),
    par_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_paralelo OWNER TO arturo_dawa;

--
-- Name: tb_paralelo_par_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_paralelo_par_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_paralelo_par_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_paralelo_par_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_paralelo_par_id_seq OWNED BY dawa.tb_paralelo.par_id;


--
-- Name: tb_parametro; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_parametro (
    prm_id integer NOT NULL,
    prm_codigo character varying(50) NOT NULL,
    prm_valor character varying(100) NOT NULL,
    prm_descripcion character varying(300)
);


ALTER TABLE dawa.tb_parametro OWNER TO arturo_dawa;

--
-- Name: tb_parametro_prm_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_parametro_prm_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_parametro_prm_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_parametro_prm_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_parametro_prm_id_seq OWNED BY dawa.tb_parametro.prm_id;


--
-- Name: tb_periodo; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_periodo (
    prd_id integer NOT NULL,
    prd_name character varying(80) NOT NULL,
    prd_fecha_inicio date NOT NULL,
    prd_fecha_fin date NOT NULL,
    prd_activo boolean DEFAULT false NOT NULL,
    prd_state boolean DEFAULT true NOT NULL,
    prd_created_by character varying(50),
    prd_created_date timestamp without time zone DEFAULT now() NOT NULL,
    prd_modified_by character varying(50),
    prd_modified_date timestamp without time zone,
    prd_deleted_by character varying(50),
    prd_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_periodo OWNER TO arturo_dawa;

--
-- Name: tb_periodo_prd_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_periodo_prd_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_periodo_prd_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_periodo_prd_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_periodo_prd_id_seq OWNED BY dawa.tb_periodo.prd_id;


--
-- Name: tb_permiso; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_permiso (
    per_id integer NOT NULL,
    per_name character varying(80) NOT NULL,
    per_description character varying(200),
    per_modulo character varying(80),
    per_state boolean DEFAULT true NOT NULL,
    per_created_by character varying(50),
    per_created_date timestamp without time zone DEFAULT now() NOT NULL,
    per_modified_by character varying(50),
    per_modified_date timestamp without time zone,
    per_deleted_by character varying(50),
    per_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_permiso OWNER TO arturo_dawa;

--
-- Name: tb_permiso_per_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_permiso_per_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_permiso_per_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_permiso_per_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_permiso_per_id_seq OWNED BY dawa.tb_permiso.per_id;


--
-- Name: tb_rol; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_rol (
    rol_id integer NOT NULL,
    rol_name character varying(50) NOT NULL,
    rol_description character varying(200),
    rol_state boolean DEFAULT true NOT NULL,
    rol_created_by character varying(50),
    rol_created_date timestamp without time zone DEFAULT now() NOT NULL,
    rol_modified_by character varying(50),
    rol_modified_date timestamp without time zone,
    rol_deleted_by character varying(50),
    rol_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_rol OWNER TO arturo_dawa;

--
-- Name: tb_rol_permiso; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_rol_permiso (
    rpe_id integer NOT NULL,
    rpe_rol_id integer NOT NULL,
    rpe_permiso_id integer NOT NULL,
    rpe_state boolean DEFAULT true NOT NULL,
    rpe_created_by character varying(50),
    rpe_created_date timestamp without time zone DEFAULT now() NOT NULL,
    rpe_deleted_by character varying(50),
    rpe_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_rol_permiso OWNER TO arturo_dawa;

--
-- Name: tb_rol_permiso_rpe_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_rol_permiso_rpe_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_rol_permiso_rpe_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_rol_permiso_rpe_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_rol_permiso_rpe_id_seq OWNED BY dawa.tb_rol_permiso.rpe_id;


--
-- Name: tb_rol_rol_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_rol_rol_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_rol_rol_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_rol_rol_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_rol_rol_id_seq OWNED BY dawa.tb_rol.rol_id;


--
-- Name: tb_seguimiento; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_seguimiento (
    seg_id integer NOT NULL,
    seg_tutoria_id integer,
    seg_estudiante_id integer NOT NULL,
    seg_motivo character varying(300) NOT NULL,
    seg_acciones character varying(800),
    seg_estado character varying(20) DEFAULT 'ABIERTO'::character varying NOT NULL,
    seg_state boolean DEFAULT true NOT NULL,
    seg_created_by character varying(50),
    seg_created_date timestamp without time zone DEFAULT now() NOT NULL,
    seg_modified_by character varying(50),
    seg_modified_date timestamp without time zone,
    CONSTRAINT tb_seguimiento_seg_estado_check CHECK (((seg_estado)::text = ANY ((ARRAY['ABIERTO'::character varying, 'EN_PROCESO'::character varying, 'CERRADO'::character varying])::text[])))
);


ALTER TABLE dawa.tb_seguimiento OWNER TO arturo_dawa;

--
-- Name: tb_seguimiento_seg_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_seguimiento_seg_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_seguimiento_seg_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_seguimiento_seg_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_seguimiento_seg_id_seq OWNED BY dawa.tb_seguimiento.seg_id;


--
-- Name: tb_token_revocado; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_token_revocado (
    tok_id integer NOT NULL,
    tok_token text NOT NULL,
    tok_usuario character varying(50),
    tok_fecha timestamp without time zone DEFAULT now() NOT NULL
);


ALTER TABLE dawa.tb_token_revocado OWNER TO arturo_dawa;

--
-- Name: tb_token_revocado_tok_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_token_revocado_tok_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_token_revocado_tok_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_token_revocado_tok_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_token_revocado_tok_id_seq OWNED BY dawa.tb_token_revocado.tok_id;


--
-- Name: tb_tutoria; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_tutoria (
    tut_id integer NOT NULL,
    tut_estudiante_id integer NOT NULL,
    tut_docente_id integer,
    tut_asignatura_id integer NOT NULL,
    tut_tema character varying(200) NOT NULL,
    tut_descripcion character varying(500),
    tut_fecha date NOT NULL,
    tut_hora_inicio time without time zone NOT NULL,
    tut_hora_fin time without time zone NOT NULL,
    tut_modalidad character varying(20) DEFAULT 'PRESENCIAL'::character varying NOT NULL,
    tut_estado character varying(20) DEFAULT 'SOLICITADA'::character varying NOT NULL,
    tut_asistencia boolean,
    tut_state boolean DEFAULT true NOT NULL,
    tut_created_by character varying(50),
    tut_created_date timestamp without time zone DEFAULT now() NOT NULL,
    tut_modified_by character varying(50),
    tut_modified_date timestamp without time zone,
    tut_horario_id integer,
    CONSTRAINT tb_tutoria_tut_estado_check CHECK (((tut_estado)::text = ANY ((ARRAY['SOLICITADA'::character varying, 'PENDIENTE'::character varying, 'CONFIRMADA'::character varying, 'ATENDIDA'::character varying, 'CANCELADA'::character varying, 'NO_ASISTIDA'::character varying])::text[])))
);


ALTER TABLE dawa.tb_tutoria OWNER TO arturo_dawa;

--
-- Name: tb_tutoria_tut_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_tutoria_tut_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_tutoria_tut_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_tutoria_tut_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_tutoria_tut_id_seq OWNED BY dawa.tb_tutoria.tut_id;


--
-- Name: tb_user; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_user (
    usr_id integer NOT NULL,
    usr_login character varying(50) NOT NULL,
    usr_password character varying(200) NOT NULL,
    usr_name character varying(150) NOT NULL,
    usr_mail character varying(150) NOT NULL,
    usr_state boolean DEFAULT true NOT NULL,
    usr_created_by character varying(50),
    usr_created_date timestamp without time zone DEFAULT now() NOT NULL,
    usr_modified_by character varying(50),
    usr_modified_date timestamp without time zone,
    usr_deleted_by character varying(50),
    usr_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_user OWNER TO arturo_dawa;

--
-- Name: tb_user_rol; Type: TABLE; Schema: dawa; Owner: postgres
--

CREATE TABLE dawa.tb_user_rol (
    uro_id integer NOT NULL,
    uro_user_id integer NOT NULL,
    uro_rol_id integer NOT NULL,
    uro_state boolean DEFAULT true NOT NULL,
    uro_created_by character varying(50),
    uro_created_date timestamp without time zone DEFAULT now() NOT NULL,
    uro_deleted_by character varying(50),
    uro_deleted_date timestamp without time zone
);


ALTER TABLE dawa.tb_user_rol OWNER TO arturo_dawa;

--
-- Name: tb_user_rol_uro_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_user_rol_uro_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_user_rol_uro_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_user_rol_uro_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_user_rol_uro_id_seq OWNED BY dawa.tb_user_rol.uro_id;


--
-- Name: tb_user_usr_id_seq; Type: SEQUENCE; Schema: dawa; Owner: postgres
--

CREATE SEQUENCE dawa.tb_user_usr_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE dawa.tb_user_usr_id_seq OWNER TO arturo_dawa;

--
-- Name: tb_user_usr_id_seq; Type: SEQUENCE OWNED BY; Schema: dawa; Owner: postgres
--

ALTER SEQUENCE dawa.tb_user_usr_id_seq OWNED BY dawa.tb_user.usr_id;


--
-- Name: tb_asignatura asi_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_asignatura ALTER COLUMN asi_id SET DEFAULT nextval('dawa.tb_asignatura_asi_id_seq'::regclass);


--
-- Name: tb_auditoria_acceso aud_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_auditoria_acceso ALTER COLUMN aud_id SET DEFAULT nextval('dawa.tb_auditoria_acceso_aud_id_seq'::regclass);


--
-- Name: tb_bitacora bit_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_bitacora ALTER COLUMN bit_id SET DEFAULT nextval('dawa.tb_bitacora_bit_id_seq'::regclass);


--
-- Name: tb_carrera car_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_carrera ALTER COLUMN car_id SET DEFAULT nextval('dawa.tb_carrera_car_id_seq'::regclass);


--
-- Name: tb_chat chat_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_chat ALTER COLUMN chat_id SET DEFAULT nextval('dawa.tb_chat_chat_id_seq'::regclass);


--
-- Name: tb_chat_mensaje mensaje_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_chat_mensaje ALTER COLUMN mensaje_id SET DEFAULT nextval('dawa.tb_chat_mensaje_mensaje_id_seq'::regclass);


--
-- Name: tb_conocimiento_ia con_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_conocimiento_ia ALTER COLUMN con_id SET DEFAULT nextval('dawa.tb_conocimiento_ia_con_id_seq'::regclass);


--
-- Name: tb_docente doc_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_docente ALTER COLUMN doc_id SET DEFAULT nextval('dawa.tb_docente_doc_id_seq'::regclass);


--
-- Name: tb_estudiante est_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_estudiante ALTER COLUMN est_id SET DEFAULT nextval('dawa.tb_estudiante_est_id_seq'::regclass);


--
-- Name: tb_facultad fac_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_facultad ALTER COLUMN fac_id SET DEFAULT nextval('dawa.tb_facultad_fac_id_seq'::regclass);


--
-- Name: tb_horario hor_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_horario ALTER COLUMN hor_id SET DEFAULT nextval('dawa.tb_horario_hor_id_seq'::regclass);


--
-- Name: tb_notificacion not_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_notificacion ALTER COLUMN not_id SET DEFAULT nextval('dawa.tb_notificacion_not_id_seq'::regclass);


--
-- Name: tb_paralelo par_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_paralelo ALTER COLUMN par_id SET DEFAULT nextval('dawa.tb_paralelo_par_id_seq'::regclass);


--
-- Name: tb_parametro prm_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_parametro ALTER COLUMN prm_id SET DEFAULT nextval('dawa.tb_parametro_prm_id_seq'::regclass);


--
-- Name: tb_periodo prd_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_periodo ALTER COLUMN prd_id SET DEFAULT nextval('dawa.tb_periodo_prd_id_seq'::regclass);


--
-- Name: tb_permiso per_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_permiso ALTER COLUMN per_id SET DEFAULT nextval('dawa.tb_permiso_per_id_seq'::regclass);


--
-- Name: tb_rol rol_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_rol ALTER COLUMN rol_id SET DEFAULT nextval('dawa.tb_rol_rol_id_seq'::regclass);


--
-- Name: tb_rol_permiso rpe_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_rol_permiso ALTER COLUMN rpe_id SET DEFAULT nextval('dawa.tb_rol_permiso_rpe_id_seq'::regclass);


--
-- Name: tb_seguimiento seg_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_seguimiento ALTER COLUMN seg_id SET DEFAULT nextval('dawa.tb_seguimiento_seg_id_seq'::regclass);


--
-- Name: tb_token_revocado tok_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_token_revocado ALTER COLUMN tok_id SET DEFAULT nextval('dawa.tb_token_revocado_tok_id_seq'::regclass);


--
-- Name: tb_tutoria tut_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_tutoria ALTER COLUMN tut_id SET DEFAULT nextval('dawa.tb_tutoria_tut_id_seq'::regclass);


--
-- Name: tb_user usr_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_user ALTER COLUMN usr_id SET DEFAULT nextval('dawa.tb_user_usr_id_seq'::regclass);


--
-- Name: tb_user_rol uro_id; Type: DEFAULT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_user_rol ALTER COLUMN uro_id SET DEFAULT nextval('dawa.tb_user_rol_uro_id_seq'::regclass);


--
-- Data for Name: tb_asignatura; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_asignatura (asi_id, asi_codigo, asi_name, asi_nivel, asi_carrera_id, asi_state, asi_created_by, asi_created_date, asi_modified_by, asi_modified_date, asi_deleted_by, asi_deleted_date) FROM stdin;
1	ISWD-501	Desarrollo de Aplicaciones Web Avanzada	5	1	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	ISWD-401	Programación Orientada a Objetos	4	1	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
4	ISIS-301	Estructuras de Datos	3	2	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
5	ICOM-201	Matemática Financiera	2	3	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
6	SEGINFO	Seguridad Informática	8	4	t	admin	2026-07-04 14:42:18.983485	\N	\N	\N	\N
2	ISWD-502	Base de Datos Avanzadas	6	1	t	system	2026-07-01 22:41:32.066219	admin	2026-07-04 14:42:31.304721	\N	\N
7	DMULTI	Diseño Multimedia	1	5	t	admin	2026-07-05 11:27:55.750559	\N	\N	\N	\N
8	BD	Base de datos	4	1	t	coordinador	2026-07-05 16:44:25.687801	\N	\N	\N	\N
9	EG	Emprendimiento y Gestión	9	3	t	admin	2026-07-05 16:50:46.399304	\N	\N	\N	\N
\.


--
-- Data for Name: tb_auditoria_acceso; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_auditoria_acceso (aud_id, aud_usuario, aud_accion, aud_exitoso, aud_detalle, aud_fecha) FROM stdin;
1	admin	LOGIN	t	Acceso exitoso	2026-07-01 23:03:02.217055
2	admin	LOGIN	t	Acceso exitoso	2026-07-01 23:14:06.357726
3	admin	LOGIN	t	Acceso exitoso	2026-07-03 17:55:24.843798
4	admin	LOGOUT	t	Cierre de sesión	2026-07-03 17:55:37.397229
5	aespinoza	LOGIN	t	Acceso exitoso	2026-07-03 17:57:37.531423
6	aespinoza	LOGOUT	t	Cierre de sesión	2026-07-03 17:57:46.158521
7	admin	LOGIN	t	Acceso exitoso	2026-07-03 18:04:58.406359
8	admin	LOGOUT	t	Cierre de sesión	2026-07-03 18:05:06.285511
9	admin	LOGIN	t	Acceso exitoso	2026-07-03 18:27:22.941037
10	admin	LOGOUT	t	Cierre de sesión	2026-07-03 18:27:26.648804
11	coordinador	LOGIN	t	Acceso exitoso	2026-07-03 18:27:36.695022
12	coordinador	LOGOUT	t	Cierre de sesión	2026-07-03 18:29:01.952514
13	ADMIN	LOGIN	f	Credenciales no válidas	2026-07-03 18:29:07.057633
14	admin	LOGIN	t	Acceso exitoso	2026-07-03 18:29:11.369787
15	admin	LOGIN	t	Acceso exitoso	2026-07-04 02:15:57.917243
16	admin	LOGIN	t	Acceso exitoso	2026-07-04 08:05:44.659689
17	admin	LOGIN	t	Acceso exitoso	2026-07-04 08:24:08.69479
18	admin	LOGOUT	t	Cierre de sesión	2026-07-04 08:30:54.863642
19	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 08:31:09.312331
20	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 08:31:37.6821
21	admin	LOGIN	t	Acceso exitoso	2026-07-04 08:32:42.303405
22	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 08:33:16.024888
23	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 08:33:48.262066
24	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 08:33:58.788987
25	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 08:34:09.847018
26	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 08:34:21.737377
27	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 08:35:06.150573
28	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 08:35:09.356086
29	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 08:47:55.65629
30	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 08:48:02.00333
31	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 08:48:04.289321
32	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 08:48:14.251735
33	admin	LOGIN	t	Acceso exitoso	2026-07-04 08:48:19.672709
34	admin	LOGOUT	t	Cierre de sesión	2026-07-04 08:49:52.59668
35	admin	LOGIN	t	Acceso exitoso	2026-07-04 08:55:04.343939
36	admin	LOGOUT	t	Cierre de sesión	2026-07-04 08:55:21.362608
37	admin	LOGIN	t	Acceso exitoso	2026-07-04 10:39:32.533973
38	admin	LOGOUT	t	Cierre de sesión	2026-07-04 10:40:04.549834
39	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 10:40:09.851602
40	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 10:40:17.724553
41	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 10:44:27.693815
42	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 10:45:50.331506
43	jcedeno	LOGIN	f	Credenciales no válidas	2026-07-04 10:45:57.745985
44	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 10:46:04.813092
45	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 13:26:57.216556
46	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 13:27:07.55065
47	admin	LOGIN	t	Acceso exitoso	2026-07-04 13:27:10.222998
48	admin	LOGOUT	t	Cierre de sesión	2026-07-04 13:27:22.172565
49	admin	LOGIN	t	Acceso exitoso	2026-07-04 13:27:23.803852
50	admin	LOGOUT	t	Cierre de sesión	2026-07-04 13:28:35.860232
51	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 13:28:40.420714
52	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 13:28:58.186543
53	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 13:29:19.94576
54	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 13:33:17.286391
55	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 13:33:20.318627
56	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 13:52:09.635262
57	admin	LOGIN	t	Acceso exitoso	2026-07-04 13:52:12.87713
58	admin	LOGOUT	t	Cierre de sesión	2026-07-04 13:52:42.693587
59	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 13:52:46.012556
60	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 13:53:57.335774
61	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 13:54:03.06679
62	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 13:54:30.624343
63	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 13:54:44.006078
64	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 13:59:39.315655
65	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 13:59:40.891532
66	admin	LOGIN	t	Acceso exitoso	2026-07-04 14:03:18.177223
67	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 14:17:25.676209
68	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 14:17:27.646259
69	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 14:17:31.22905
70	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 14:17:32.36011
71	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 14:18:37.024781
72	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 14:18:40.028148
73	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 14:19:55.945089
74	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 14:19:59.087061
75	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 14:20:25.524883
76	admin	LOGIN	t	Acceso exitoso	2026-07-04 14:20:27.724354
77	admin	LOGOUT	t	Cierre de sesión	2026-07-04 14:20:47.500388
78	admin	LOGIN	t	Acceso exitoso	2026-07-04 14:22:30.988624
79	admin	LOGOUT	t	Cierre de sesión	2026-07-04 14:22:53.101673
80	admin	LOGIN	t	Acceso exitoso	2026-07-04 14:27:05.696926
81	admin	LOGOUT	t	Cierre de sesión	2026-07-04 14:48:51.570141
82	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 14:48:54.289232
83	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 14:49:55.83215
84	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 14:53:37.189778
85	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 14:53:40.059673
86	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 15:16:23.686656
87	admin	LOGIN	t	Acceso exitoso	2026-07-04 15:16:26.060646
88	admin	LOGIN	t	Acceso exitoso	2026-07-04 17:30:04.876718
89	admin	LOGOUT	t	Cierre de sesión	2026-07-04 17:30:13.219684
90	admin	LOGIN	t	Acceso exitoso	2026-07-04 17:30:51.395416
91	admin	LOGOUT	t	Cierre de sesión	2026-07-04 17:34:08.862484
92	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 17:34:11.948602
93	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 17:35:01.884591
94	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 17:35:05.000575
95	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 17:35:10.724209
96	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 17:35:14.625051
97	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 18:24:54.55322
98	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 18:24:57.832091
99	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 18:25:18.160859
100	admin	LOGIN	t	Acceso exitoso	2026-07-04 18:25:20.453232
101	admin	LOGOUT	t	Cierre de sesión	2026-07-04 18:25:30.844688
102	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 18:25:34.057584
103	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 18:25:42.587517
104	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 18:25:45.493876
105	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 18:26:48.277942
106	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 18:26:52.325981
107	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 23:28:57.44203
108	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 23:29:14.600724
109	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 23:29:17.104379
110	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 23:29:56.853842
111	admin	LOGIN	t	Acceso exitoso	2026-07-04 23:29:59.797092
112	admin	LOGOUT	t	Cierre de sesión	2026-07-04 23:38:28.344874
113	admin	LOGIN	t	Acceso exitoso	2026-07-04 23:38:31.783889
114	admin	LOGOUT	t	Cierre de sesión	2026-07-04 23:51:43.869573
115	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 23:51:47.015375
116	coordinador	LOGOUT	t	Cierre de sesión	2026-07-04 23:52:04.566929
117	admin	LOGIN	t	Acceso exitoso	2026-07-04 23:52:07.192254
118	admin	LOGOUT	t	Cierre de sesión	2026-07-04 23:52:42.837185
119	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 23:52:46.226237
120	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 23:53:01.382693
121	mzambrano	LOGIN	t	Acceso exitoso	2026-07-04 23:53:05.987509
122	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-04 23:53:11.615542
123	jcedeno	LOGIN	t	Acceso exitoso	2026-07-04 23:53:14.698381
124	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-04 23:54:04.75239
125	coordinador	LOGIN	t	Acceso exitoso	2026-07-04 23:54:08.629037
126	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:02:30.08001
127	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:10:23.395977
128	admin	LOGIN	t	Acceso exitoso	2026-07-05 09:10:25.985752
129	admin	LOGOUT	t	Cierre de sesión	2026-07-05 09:11:07.550983
130	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:11:10.953482
131	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:11:40.163539
132	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:11:45.463058
133	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:11:50.754338
134	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:11:52.75851
135	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:11:56.665777
136	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:11:59.791007
137	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:12:54.431405
138	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:12:57.457413
139	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:13:42.14411
140	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:13:44.915991
141	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:15:43.427638
142	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:15:45.021977
143	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:30:07.548896
144	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:30:09.305527
145	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:31:33.51333
146	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:31:37.452648
147	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:31:50.683763
148	admin	LOGIN	t	Acceso exitoso	2026-07-05 09:31:53.159754
149	admin	LOGOUT	t	Cierre de sesión	2026-07-05 09:32:51.982084
150	0930506233	LOGIN	f	Credenciales no válidas	2026-07-05 09:33:01.294008
151	admin	LOGIN	t	Acceso exitoso	2026-07-05 09:33:09.044406
152	admin	LOGOUT	t	Cierre de sesión	2026-07-05 09:33:32.400396
153	0930506233	LOGIN	t	Acceso exitoso	2026-07-05 09:33:38.935307
154	0930506233	LOGOUT	t	Cierre de sesión	2026-07-05 09:34:17.53401
155	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:34:21.315095
156	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:34:28.556689
157	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:34:32.193329
158	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:34:34.528637
159	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:34:56.540451
160	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:35:42.144035
161	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:35:46.225237
162	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:36:27.483476
163	admin	LOGIN	t	Acceso exitoso	2026-07-05 09:36:30.139734
164	admin	LOGOUT	t	Cierre de sesión	2026-07-05 09:36:53.562596
165	admin	LOGIN	t	Acceso exitoso	2026-07-05 09:36:57.715564
166	admin	LOGOUT	t	Cierre de sesión	2026-07-05 09:36:59.919337
167	0987654322	LOGIN	t	Acceso exitoso	2026-07-05 09:37:10.342522
168	0987654322	LOGOUT	t	Cierre de sesión	2026-07-05 09:37:52.03286
169	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:37:58.181142
170	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:38:07.518601
171	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 09:38:18.836065
172	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 09:40:08.72777
173	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:40:13.234428
174	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:40:30.13251
175	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:40:31.666831
176	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:40:32.912906
177	0930506233	LOGIN	t	Acceso exitoso	2026-07-05 09:40:42.734994
178	0930506233	LOGOUT	t	Cierre de sesión	2026-07-05 09:41:06.383572
179	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:41:08.158991
180	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:41:32.694715
181	admin	LOGIN	t	Acceso exitoso	2026-07-05 09:41:35.833486
182	admin	LOGOUT	t	Cierre de sesión	2026-07-05 09:41:58.791925
183	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:42:03.199104
184	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 09:42:17.476659
185	mzambrano	LOGIN	t	Acceso exitoso	2026-07-05 09:42:23.501588
186	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-05 09:42:31.814615
187	0930506233	LOGIN	t	Acceso exitoso	2026-07-05 09:42:41.042226
188	0930506233	LOGOUT	t	Cierre de sesión	2026-07-05 09:42:57.936725
189	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 09:43:01.536696
190	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 10:27:52.230833
191	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 10:28:13.624006
192	0930506233	LOGIN	t	Acceso exitoso	2026-07-05 10:28:16.24631
193	0930506233	LOGOUT	t	Cierre de sesión	2026-07-05 10:28:32.807047
194	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 10:28:35.772461
195	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 10:29:49.575973
196	admin	LOGIN	t	Acceso exitoso	2026-07-05 10:29:51.808338
197	admin	LOGOUT	t	Cierre de sesión	2026-07-05 10:32:39.695316
198	0930506233	LOGIN	t	Acceso exitoso	2026-07-05 10:32:49.269543
199	0930506233	LOGOUT	t	Cierre de sesión	2026-07-05 10:33:15.577473
200	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 10:33:18.55179
201	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 10:33:28.169631
202	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 10:58:16.694391
203	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 10:58:21.567037
204	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 10:58:25.834497
205	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 11:15:49.23188
206	mzambrano	LOGIN	t	Acceso exitoso	2026-07-05 11:15:53.921344
207	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-05 11:15:56.665549
208	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 11:16:00.810013
209	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 11:16:21.288451
210	admin	LOGIN	t	Acceso exitoso	2026-07-05 11:16:57.826037
211	admin	LOGOUT	t	Cierre de sesión	2026-07-05 11:18:02.967936
212	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 11:18:06.20563
213	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 11:18:17.933127
214	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 11:18:20.938387
215	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 11:19:09.627065
216	admin	LOGIN	t	Acceso exitoso	2026-07-05 11:19:12.505882
217	admin	LOGOUT	t	Cierre de sesión	2026-07-05 11:19:30.541689
218	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 11:19:33.878901
219	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 11:19:56.232629
220	admin	LOGIN	t	Acceso exitoso	2026-07-05 11:20:00.632133
221	admin	LOGOUT	t	Cierre de sesión	2026-07-05 11:28:27.844422
222	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 11:28:32.605137
223	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 11:28:36.825799
224	jcedeno	LOGIN	t	Acceso exitoso	2026-07-05 11:28:42.698219
225	jcedeno	LOGOUT	t	Cierre de sesión	2026-07-05 11:28:45.133958
226	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 11:28:49.949226
227	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 11:28:58.610005
228	mzambrano	LOGIN	t	Acceso exitoso	2026-07-05 11:29:02.902053
229	mzambrano	LOGOUT	t	Cierre de sesión	2026-07-05 11:29:06.897551
230	0123456788	LOGIN	f	Credenciales no válidas	2026-07-05 11:29:26.753017
231	admin	LOGIN	t	Acceso exitoso	2026-07-05 11:29:35.535203
232	admin	LOGOUT	t	Cierre de sesión	2026-07-05 11:29:55.390853
233	0123456788	LOGIN	t	Acceso exitoso	2026-07-05 11:29:59.632433
234	0123456788	LOGOUT	t	Cierre de sesión	2026-07-05 11:30:31.075971
235	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 11:30:34.775222
236	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 11:30:39.49955
237	admin	LOGIN	t	Acceso exitoso	2026-07-05 11:30:45.874107
238	admin	LOGOUT	t	Cierre de sesión	2026-07-05 11:31:55.414207
239	admin	LOGIN	t	Acceso exitoso	2026-07-05 11:32:00.527768
240	admin	LOGOUT	t	Cierre de sesión	2026-07-05 11:34:03.395711
241	admin	LOGIN	t	Acceso exitoso	2026-07-05 11:34:08.192872
242	admin	LOGOUT	t	Cierre de sesión	2026-07-05 11:35:28.289925
243	0987543211	LOGIN	t	Acceso exitoso	2026-07-05 11:35:30.776215
244	0987543211	LOGOUT	t	Cierre de sesión	2026-07-05 11:35:47.434845
245	0987543211	LOGIN	t	Acceso exitoso	2026-07-05 11:35:51.754431
246	0987543211	LOGOUT	t	Cierre de sesión	2026-07-05 11:35:54.12076
247	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 11:35:58.467894
248	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 11:36:02.409872
249	0987543211	LOGIN	t	Acceso exitoso	2026-07-05 11:36:06.971287
250	0987543211	LOGOUT	t	Cierre de sesión	2026-07-05 11:36:09.932063
251	0123456788	LOGIN	t	Acceso exitoso	2026-07-05 11:36:26.821105
252	0123456788	LOGOUT	t	Cierre de sesión	2026-07-05 11:36:36.914857
253	0987543211	LOGIN	t	Acceso exitoso	2026-07-05 11:36:43.408309
254	0987543211	LOGOUT	t	Cierre de sesión	2026-07-05 11:36:49.665725
255	0987543211	LOGIN	t	Acceso exitoso	2026-07-05 11:55:35.652117
256	0987543211	LOGOUT	t	Cierre de sesión	2026-07-05 11:55:42.335655
257	0987543211	LOGIN	t	Acceso exitoso	2026-07-05 11:56:36.687409
258	0987543211	LOGOUT	t	Cierre de sesión	2026-07-05 11:57:12.729533
259	0987654322	LOGIN	t	Acceso exitoso	2026-07-05 11:57:23.137936
260	0987654322	LOGOUT	t	Cierre de sesión	2026-07-05 11:57:39.705896
261	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 16:41:07.378015
262	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 16:41:12.606366
263	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 16:41:15.671897
264	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 16:41:18.701209
265	0930506233	LOGIN	t	Acceso exitoso	2026-07-05 16:41:21.373315
266	0930506233	LOGOUT	t	Cierre de sesión	2026-07-05 16:42:59.448073
267	admin	LOGIN	t	Acceso exitoso	2026-07-05 16:43:05.850226
268	admin	LOGOUT	t	Cierre de sesión	2026-07-05 16:43:16.690724
269	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 16:43:19.904163
270	admin	LOGIN	t	Acceso exitoso	2026-07-05 16:44:53.991674
271	admin	LOGOUT	t	Cierre de sesión	2026-07-05 16:47:59.723561
272	admin	LOGIN	t	Acceso exitoso	2026-07-05 16:48:54.029556
273	admin	LOGOUT	t	Cierre de sesión	2026-07-05 16:49:21.334657
274	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 16:49:24.234601
275	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 16:49:46.86301
276	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 16:49:50.551007
277	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 16:50:07.921089
278	admin	LOGIN	t	Acceso exitoso	2026-07-05 16:50:11.742608
279	admin	LOGOUT	t	Cierre de sesión	2026-07-05 16:50:55.901973
280	coordinador	LOGIN	t	Acceso exitoso	2026-07-05 16:50:59.946893
281	coordinador	LOGOUT	t	Cierre de sesión	2026-07-05 16:51:31.081333
282	admin	LOGIN	t	Acceso exitoso	2026-07-05 16:51:35.323376
283	admin	LOGOUT	t	Cierre de sesión	2026-07-05 16:51:46.718864
284	0987654322	LOGIN	t	Acceso exitoso	2026-07-05 16:51:49.634346
285	0987654322	LOGOUT	t	Cierre de sesión	2026-07-05 16:52:22.237944
286	0987654321	LOGIN	t	Acceso exitoso	2026-07-05 16:52:26.50445
287	0987654321	LOGOUT	t	Cierre de sesión	2026-07-05 16:52:29.41258
288	0930506233	LOGIN	t	Acceso exitoso	2026-07-05 16:52:32.441618
289	0930506233	LOGOUT	t	Cierre de sesión	2026-07-05 16:53:11.821407
290	0987654322	LOGIN	t	Acceso exitoso	2026-07-05 16:53:14.502658
291	0987654322	LOGOUT	t	Cierre de sesión	2026-07-05 16:55:38.752081
292	admin	LOGIN	t	Acceso exitoso	2026-07-05 16:55:43.072467
293	admin	LOGOUT	t	Cierre de sesión	2026-07-05 16:58:47.482229
294	admin	LOGIN	t	Acceso exitoso	2026-07-05 17:04:02.201541
295	admin	LOGOUT	t	Cierre de sesión	2026-07-05 17:06:03.632655
296	admin	LOGIN	t	Acceso exitoso	2026-07-08 17:55:39.767395
297	admin	LOGOUT	t	Cierre de sesión	2026-07-08 17:56:02.870845
\.


--
-- Data for Name: tb_bitacora; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_bitacora (bit_id, bit_tutoria_id, bit_observaciones, bit_recomendaciones, bit_requiere_seguimiento, bit_state, bit_created_by, bit_created_date) FROM stdin;
1	2	Se trabajó triggers	Practicar más	t	t	jcedeno	2026-07-04 14:18:28.328905
2	11	xd	xd	t	t	0987654322	2026-07-05 16:55:00.249467
\.


--
-- Data for Name: tb_carrera; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_carrera (car_id, car_name, car_description, car_facultad_id, car_state, car_created_by, car_created_date, car_modified_by, car_modified_date, car_deleted_by, car_deleted_date) FROM stdin;
1	Ingeniería en Software	Carrera de Ingeniería en Software	1	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
2	Ingeniería en Sistemas	Carrera de Ingeniería en Sistemas	1	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	Ingeniería Comercial	Carrera de Ingeniería Comercial	2	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
4	Ingenieria en tecnologia y Ciencias de la Informacion	TICS	1	t	admin	2026-07-04 14:41:49.174418	\N	\N	\N	\N
5	Diseño Audiovisual	Diseño	4	t	admin	2026-07-05 11:23:19.628867	\N	\N	\N	\N
\.


--
-- Data for Name: tb_chat; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_chat (chat_id, chat_estudiante_id, chat_titulo, chat_fecha_creacion, chat_fecha_actualizacion, chat_estado) FROM stdin;
\.


--
-- Data for Name: tb_chat_mensaje; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_chat_mensaje (mensaje_id, mensaje_chat_id, mensaje_rol, mensaje_contenido, mensaje_fecha) FROM stdin;
\.


--
-- Data for Name: tb_conocimiento_ia; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_conocimiento_ia (con_id, con_tipo, con_titulo, con_pregunta, con_respuesta, con_palabras_clave, con_fuente, con_state, con_created_by, con_created_date, con_modified_by, con_modified_date, con_deleted_by, con_deleted_date) FROM stdin;
1	FAQ	Cancelar tutoría	¿Cómo cancelo mi tutoría?	Puedes cancelar una tutoría confirmada siempre que lo hagas con al menos 24 horas de anticipación. También puedes hacerlo desde el asistente virtual.	cancelar,tutoria,cancelacion,anular	Reglamento de Tutorías	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
2	FAQ	Inasistencia	¿Qué pasa si no asisto a una tutoría?	La tutoría quedará registrada como "No asistida" en tu historial. Tres inasistencias consecutivas pueden generar la suspensión temporal del servicio de tutorías.	inasistencia,no asistir,falta,ausencia	Política Institucional	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
3	FAQ	Confirmación de tutoría	¿Cómo sé si mi tutoría fue confirmada?	Recibirás una notificación dentro del sistema cuando el docente confirme tu solicitud. También puedes revisar el estado desde el historial de tutorías.	confirmada,estado,tutoria,notificacion	Manual del Estudiante	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
4	FAQ	Cantidad de tutorías	¿Cuántas tutorías puedo solicitar?	No existe un límite fijo, aunque se recomienda no exceder tres tutorías por asignatura al mes.	limite,cantidad,tutorias,maximo	Reglamento	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
5	FAQ	Horarios de tutoría	¿En qué horarios están disponibles las tutorías?	Los horarios dependen de la disponibilidad de cada docente y pueden consultarse al momento de realizar una solicitud.	horarios,disponibilidad,horario,tutoria	Manual del Estudiante	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
6	REGLAMENTO	Reglamento general	\N	Las solicitudes deben realizarse con al menos 48 horas de anticipación. El docente dispone de hasta 24 horas para aceptar o rechazar la solicitud.	reglamento,normas,anticipacion,48 horas	Reglamento de Tutorías	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
7	MANUAL	Uso del sistema	\N	Ingresa con tus credenciales institucionales y utiliza el módulo "Solicitar tutoría" para registrar una nueva solicitud.	manual,sistema,credenciales,login	Manual del Estudiante	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
8	POLITICA	Canales de atención	\N	Los estudiantes pueden comunicarse mediante el sistema de tutorías, el correo institucional o directamente en coordinación académica. El horario de atención es de lunes a viernes de 08:00 a 17:00.	correo,contacto,coordinacion,horario,atencion	Política Institucional	t	system	2026-07-08 18:20:50.467285	\N	\N	\N	\N
\.


--
-- Data for Name: tb_docente; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_docente (doc_id, doc_cedula, doc_nombres, doc_apellidos, doc_correo, doc_telefono, doc_user_id, doc_state, doc_created_by, doc_created_date, doc_modified_by, doc_modified_date, doc_deleted_by, doc_deleted_date) FROM stdin;
1	0912345678	Juan Carlos	Cedeño	juan.cedenor@ug.edu.ec	0991234567	3	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
2	0923456789	Lucía	Morales Andrade	lucia.morales@ug.edu.ec	0997654321	4	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
5	0987654322	Anthony Ricardo	Abril Flor	aricardof@ug.edu.ec	0987654321	9	t	admin	2026-07-04 23:39:30.548475	admin	2026-07-05 09:36:43.645533	\N	\N
3	0987654321	Juan	Mora Frutilla	juanm@ug.edu.ec	0993762878	\N	t	admin	2026-07-04 17:33:25.863244	admin	2026-07-05 11:19:21.94947	\N	\N
6	0123456788	Wilmer de Jesús	Macías Tomalá	wmacias@ug.edu.ec	0993762871	11	t	admin	2026-07-05 11:21:08.474799	admin	2026-07-05 11:29:51.318436	\N	\N
\.


--
-- Data for Name: tb_estudiante; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_estudiante (est_id, est_cedula, est_nombres, est_apellidos, est_correo, est_telefono, est_nivel, est_carrera_id, est_user_id, est_state, est_created_by, est_created_date, est_modified_by, est_modified_date, est_deleted_by, est_deleted_date) FROM stdin;
1	0934567890	Andrés	Espinoza Vera	andres.espinoza@ug.edu.ec	0987112233	5	1	5	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
6	0123456789	Kevin Alejandro	Guaranda Toala	kevs@ug.edu.ec	0998765432	1	4	7	t	admin	2026-07-04 23:40:14.359298	admin	2026-07-05 09:10:59.619723	\N	\N
3	0930506233	Arturo José	Vásquez Cubero	avasquez.cub@ug.edu.ec	0993762878	7	1	8	t	admin	2026-07-04 15:41:44.352831	admin	2026-07-05 09:32:37.276547	\N	\N
5	0930506282	Jhoselin Elizabeth	Cubero Guerrero	jeliza.cub@ug.edu.ec	0993762872	9	3	\N	t	admin	2026-07-04 17:31:59.899032	admin	2026-07-05 10:30:51.344333	\N	\N
2	0945678902	María José	Zambrano Loor	maria.zambrano@ug.edu.ec	0986223344	5	1	12	t	system	2026-07-01 22:41:32.066219	admin	2026-07-05 11:34:31.172239	\N	\N
7	0987543211	Daniela Isabel	Cornejo Cando	dcornejo@ug.edu.ec	0998765432	1	5	13	t	admin	2026-07-05 11:33:14.685705	admin	2026-07-05 11:35:10.08846	\N	\N
\.


--
-- Data for Name: tb_facultad; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_facultad (fac_id, fac_name, fac_description, fac_state, fac_created_by, fac_created_date, fac_modified_by, fac_modified_date, fac_deleted_by, fac_deleted_date) FROM stdin;
1	Ciencias Matemáticas y Físicas	Facultad de Ciencias Matemáticas y Físicas	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
2	Ciencias Administrativas	Facultad de Ciencias Administrativas	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	Ciencias de la Economia	Economia	f	admin	2026-07-04 14:39:22.433458	admin	2026-07-04 14:39:59.056679	admin	2026-07-04 14:40:25.268927
4	Facultad de Artes	Arte 	t	admin	2026-07-05 11:23:00.796188	admin	2026-07-05 11:23:05.139767	\N	\N
\.


--
-- Data for Name: tb_horario; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_horario (hor_id, hor_docente_id, hor_periodo_id, hor_dia_semana, hor_hora_inicio, hor_hora_fin, hor_modalidad, hor_state, hor_created_by, hor_created_date, hor_modified_by, hor_modified_date, hor_deleted_by, hor_deleted_date, hor_asignatura_id, hor_fecha, hor_ocupado) FROM stdin;
1	1	2	1	10:00:00	12:00:00	PRESENCIAL	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N	\N	\N	f
2	1	2	3	15:00:00	17:00:00	VIRTUAL	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N	\N	\N	f
3	1	2	5	09:00:00	11:00:00	PRESENCIAL	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N	\N	\N	f
4	2	2	2	08:00:00	10:00:00	PRESENCIAL	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N	\N	\N	f
5	2	2	4	14:00:00	16:00:00	VIRTUAL	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N	\N	\N	f
7	1	\N	\N	10:00:00	12:00:00	PRESENCIAL	t	jcedeno	2026-07-05 09:11:33.298283	\N	\N	\N	\N	3	2026-07-07	f
8	1	\N	\N	10:00:00	12:00:00	PRESENCIAL	t	jcedeno	2026-07-05 09:35:33.62232	\N	\N	\N	\N	3	2026-07-09	t
6	1	\N	\N	11:00:00	13:00:00	PRESENCIAL	t	jcedeno	2026-07-04 23:53:54.449213	\N	\N	\N	\N	4	2026-07-13	t
10	6	\N	\N	12:00:00	15:00:00	PRESENCIAL	t	0123456788	2026-07-05 11:30:28.757216	\N	\N	\N	\N	7	2026-07-08	t
9	5	\N	\N	10:00:00	15:01:00	PRESENCIAL	t	0987654322	2026-07-05 09:37:48.945651	\N	\N	\N	\N	5	2026-07-08	t
11	5	\N	\N	20:00:00	22:00:00	PRESENCIAL	t	0987654322	2026-07-05 16:52:18.550706	\N	\N	\N	\N	9	2026-07-18	t
\.


--
-- Data for Name: tb_notificacion; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_notificacion (not_id, not_user_id, not_titulo, not_mensaje, not_leida, not_state, not_fecha) FROM stdin;
2	3	Tutoría CONFIRMADA	La tutoría sobre 'Normalización de tablas' cambió al estado CONFIRMADA	f	t	2026-07-04 14:16:06.90476
4	3	Tutoría ATENDIDA	La tutoría sobre 'Normalización de tablas' cambió al estado ATENDIDA	f	t	2026-07-04 14:17:02.850476
5	5	Tutoría NO_ASISTIDA	La tutoría sobre 'Microservicios con Flask' cambió al estado NO_ASISTIDA	f	t	2026-07-04 14:17:04.898063
6	3	Tutoría NO_ASISTIDA	La tutoría sobre 'Microservicios con Flask' cambió al estado NO_ASISTIDA	f	t	2026-07-04 14:17:04.929125
7	5	Tutoría PENDIENTE	La tutoría sobre 'Herencia y polimorfismo' cambió al estado PENDIENTE	f	t	2026-07-04 14:17:15.28027
8	3	Tutoría PENDIENTE	La tutoría sobre 'Herencia y polimorfismo' cambió al estado PENDIENTE	f	t	2026-07-04 14:17:15.312992
9	5	Tutoría CONFIRMADA	La tutoría sobre 'Herencia y polimorfismo' cambió al estado CONFIRMADA	f	t	2026-07-04 14:17:15.812294
10	3	Tutoría CONFIRMADA	La tutoría sobre 'Herencia y polimorfismo' cambió al estado CONFIRMADA	f	t	2026-07-04 14:17:15.951576
11	5	Tutoría ATENDIDA	La tutoría sobre 'Herencia y polimorfismo' cambió al estado ATENDIDA	f	t	2026-07-04 14:17:52.32458
12	3	Tutoría ATENDIDA	La tutoría sobre 'Herencia y polimorfismo' cambió al estado ATENDIDA	f	t	2026-07-04 14:17:52.356962
1	6	Tutoría CONFIRMADA	La tutoría sobre 'Normalización de tablas' cambió al estado CONFIRMADA	t	t	2026-07-04 14:16:06.869938
3	6	Tutoría ATENDIDA	La tutoría sobre 'Normalización de tablas' cambió al estado ATENDIDA	t	t	2026-07-04 14:17:02.816896
13	6	Tutoría CANCELADA	La tutoría sobre 'Dudas sobre triggers' cambió al estado CANCELADA	t	t	2026-07-04 17:53:42.780323
14	6	Tutoría PENDIENTE	La tutoría sobre 'Arquitectura MVC' cambió al estado PENDIENTE	f	t	2026-07-04 23:52:54.700127
15	3	Tutoría PENDIENTE	La tutoría sobre 'Arquitectura MVC' cambió al estado PENDIENTE	f	t	2026-07-04 23:52:54.832118
16	6	Tutoría CONFIRMADA	La tutoría sobre 'Arquitectura MVC' cambió al estado CONFIRMADA	f	t	2026-07-04 23:52:55.431274
17	3	Tutoría CONFIRMADA	La tutoría sobre 'Arquitectura MVC' cambió al estado CONFIRMADA	f	t	2026-07-04 23:52:55.462645
18	6	Tutoría ATENDIDA	La tutoría sobre 'Arquitectura MVC' cambió al estado ATENDIDA	f	t	2026-07-04 23:52:58.651281
19	3	Tutoría ATENDIDA	La tutoría sobre 'Arquitectura MVC' cambió al estado ATENDIDA	f	t	2026-07-04 23:52:58.685393
20	6	Tutoría PENDIENTE	La tutoría sobre 'Dudas sobre triggers' cambió al estado PENDIENTE	f	t	2026-07-05 09:30:22.267034
21	8	Tutoría CANCELADA	La tutoría sobre 'Arquitectura MVC' cambió al estado CANCELADA	f	t	2026-07-05 09:39:52.178131
22	3	Tutoría CANCELADA	La tutoría sobre 'Arquitectura MVC' cambió al estado CANCELADA	f	t	2026-07-05 09:39:52.206554
23	8	Tutoría CANCELADA	La tutoría sobre 'Arquitectura MVC' cambió al estado CANCELADA	f	t	2026-07-05 09:41:54.9741
24	3	Tutoría CANCELADA	La tutoría sobre 'Arquitectura MVC' cambió al estado CANCELADA	f	t	2026-07-05 09:41:55.006401
25	6	Tutoría CANCELADA	La tutoría sobre 'Dudas sobre triggers' cambió al estado CANCELADA	f	t	2026-07-05 09:42:28.836826
26	8	Tutoría CONFIRMADA	La tutoría sobre 'MVC' cambió al estado CONFIRMADA	f	t	2026-07-05 10:28:03.299145
27	3	Tutoría CONFIRMADA	La tutoría sobre 'MVC' cambió al estado CONFIRMADA	f	t	2026-07-05 10:28:03.330919
28	8	Tutoría CONFIRMADA	La tutoría sobre 'Arboles' cambió al estado CONFIRMADA	f	t	2026-07-05 10:33:25.848531
29	3	Tutoría CONFIRMADA	La tutoría sobre 'Arboles' cambió al estado CONFIRMADA	f	t	2026-07-05 10:33:25.880907
30	13	Tutoría CONFIRMADA	La tutoría sobre 'Primer parcial' cambió al estado CONFIRMADA	f	t	2026-07-05 11:36:32.006781
31	11	Tutoría CONFIRMADA	La tutoría sobre 'Primer parcial' cambió al estado CONFIRMADA	f	t	2026-07-05 11:36:32.03834
32	13	Tutoría ATENDIDA	La tutoría sobre 'Primer parcial' cambió al estado ATENDIDA	f	t	2026-07-05 11:36:34.715753
33	11	Tutoría ATENDIDA	La tutoría sobre 'Primer parcial' cambió al estado ATENDIDA	f	t	2026-07-05 11:36:34.74823
34	13	Tutoría CONFIRMADA	La tutoría sobre 'Matematicas' cambió al estado CONFIRMADA	f	t	2026-07-05 11:57:37.166029
35	9	Tutoría CONFIRMADA	La tutoría sobre 'Matematicas' cambió al estado CONFIRMADA	f	t	2026-07-05 11:57:37.19626
36	13	Tutoría ATENDIDA	La tutoría sobre 'Matematicas' cambió al estado ATENDIDA	f	t	2026-07-05 16:53:37.278182
37	9	Tutoría ATENDIDA	La tutoría sobre 'Matematicas' cambió al estado ATENDIDA	f	t	2026-07-05 16:53:37.309375
38	8	Tutoría CONFIRMADA	La tutoría sobre 'Quiero repasar la segunda semana' cambió al estado CONFIRMADA	f	t	2026-07-05 16:54:12.219988
39	9	Tutoría CONFIRMADA	La tutoría sobre 'Quiero repasar la segunda semana' cambió al estado CONFIRMADA	f	t	2026-07-05 16:54:12.252837
\.


--
-- Data for Name: tb_paralelo; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_paralelo (par_id, par_name, par_asignatura_id, par_periodo_id, par_docente_id, par_state, par_created_by, par_created_date, par_modified_by, par_modified_date, par_deleted_by, par_deleted_date) FROM stdin;
2	SOF-S-MA-5-2	2	2	2	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	SOF-S-MA-4-1	3	2	1	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
1	SOF-S-MA-5-1	4	2	1	t	system	2026-07-01 22:41:32.066219	admin	2026-07-04 14:43:38.825249	\N	\N
6	A	5	2	5	t	coordinador	2026-07-05 09:14:39.421115	\N	\N	\N	\N
7	A	2	2	5	t	coordinador	2026-07-05 09:14:54.51666	\N	\N	\N	\N
4	SOFT-S-MA-7-1	1	1	3	t	admin	2026-07-04 14:27:55.196736	admin	2026-07-05 10:31:19.84078	\N	\N
5	A	2	3	2	t	coordinador	2026-07-05 09:14:18.513281	admin	2026-07-05 10:31:30.981323	\N	\N
8	B	7	2	6	t	admin	2026-07-05 11:28:10.901887	\N	\N	\N	\N
9	A	8	2	3	t	admin	2026-07-05 16:47:45.613229	\N	\N	\N	\N
10	A	9	3	5	t	coordinador	2026-07-05 16:51:15.097799	\N	\N	\N	\N
\.


--
-- Data for Name: tb_parametro; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_parametro (prm_id, prm_codigo, prm_valor, prm_descripcion) FROM stdin;
1	HORAS_LIMITE_CANCELACION	2	Horas mínimas de anticipación para cancelar una tutoría
\.


--
-- Data for Name: tb_periodo; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_periodo (prd_id, prd_name, prd_fecha_inicio, prd_fecha_fin, prd_activo, prd_state, prd_created_by, prd_created_date, prd_modified_by, prd_modified_date, prd_deleted_by, prd_deleted_date) FROM stdin;
1	2025-2026 CII	2025-11-01	2026-03-31	f	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
2	2026-2027 CI	2026-05-01	2026-09-30	t	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	2026-2027 CII	2026-10-01	2026-12-18	f	t	admin	2026-07-04 14:43:07.847878	admin	2026-07-05 10:31:57.079115	\N	\N
\.


--
-- Data for Name: tb_permiso; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_permiso (per_id, per_name, per_description, per_modulo, per_state, per_created_by, per_created_date, per_modified_by, per_modified_date, per_deleted_by, per_deleted_date) FROM stdin;
1	GESTION_USUARIOS	Crear, editar y eliminar usuarios	SEGURIDAD	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
2	GESTION_ROLES	Crear, editar y eliminar roles	SEGURIDAD	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	AUDITORIA_ACCESOS	Consultar auditoría de accesos	SEGURIDAD	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
4	GESTION_ACADEMICA	Administrar facultades, carreras y materias	ACADEMICO	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
5	GESTION_PERIODOS	Administrar periodos académicos	ACADEMICO	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
6	GESTION_HORARIOS	Parametrizar horarios de atención	ACADEMICO	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
7	DASHBOARD_ADMIN	Visualizar dashboard administrativo	ACADEMICO	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
8	SOLICITAR_TUTORIA	Registrar solicitudes de tutoría	TUTORIAS	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
9	ATENDER_TUTORIA	Confirmar, atender y registrar bitácora	TUTORIAS	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
10	REPORTES_TUTORIA	Consultar reportes de tutorías	TUTORIAS	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
\.


--
-- Data for Name: tb_rol; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_rol (rol_id, rol_name, rol_description, rol_state, rol_created_by, rol_created_date, rol_modified_by, rol_modified_date, rol_deleted_by, rol_deleted_date) FROM stdin;
1	ADMINISTRADOR	Administrador general del sistema	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
2	COORDINADOR	Coordinador académico	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	DOCENTE	Docente tutor	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
4	ESTUDIANTE	Estudiante solicitante de tutorías	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
\.


--
-- Data for Name: tb_rol_permiso; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_rol_permiso (rpe_id, rpe_rol_id, rpe_permiso_id, rpe_state, rpe_created_by, rpe_created_date, rpe_deleted_by, rpe_deleted_date) FROM stdin;
1	1	1	t	system	2026-07-01 22:41:32.066219	\N	\N
2	1	2	t	system	2026-07-01 22:41:32.066219	\N	\N
3	1	3	t	system	2026-07-01 22:41:32.066219	\N	\N
4	1	4	t	system	2026-07-01 22:41:32.066219	\N	\N
5	1	5	t	system	2026-07-01 22:41:32.066219	\N	\N
6	1	6	t	system	2026-07-01 22:41:32.066219	\N	\N
7	1	7	t	system	2026-07-01 22:41:32.066219	\N	\N
8	1	8	t	system	2026-07-01 22:41:32.066219	\N	\N
9	1	9	t	system	2026-07-01 22:41:32.066219	\N	\N
10	1	10	t	system	2026-07-01 22:41:32.066219	\N	\N
11	2	4	t	system	2026-07-01 22:41:32.066219	\N	\N
12	2	5	t	system	2026-07-01 22:41:32.066219	\N	\N
13	2	6	t	system	2026-07-01 22:41:32.066219	\N	\N
14	2	7	t	system	2026-07-01 22:41:32.066219	\N	\N
15	2	10	t	system	2026-07-01 22:41:32.066219	\N	\N
16	3	9	t	system	2026-07-01 22:41:32.066219	\N	\N
17	3	10	t	system	2026-07-01 22:41:32.066219	\N	\N
18	4	8	t	system	2026-07-01 22:41:32.066219	\N	\N
\.


--
-- Data for Name: tb_seguimiento; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_seguimiento (seg_id, seg_tutoria_id, seg_estudiante_id, seg_motivo, seg_acciones, seg_estado, seg_state, seg_created_by, seg_created_date, seg_modified_by, seg_modified_date) FROM stdin;
2	\N	3	Dificultades en la asignatura de POE	Tareas y acompañamiento	ABIERTO	t	coordinador	2026-07-05 10:59:45.900358	\N	\N
\.


--
-- Data for Name: tb_token_revocado; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_token_revocado (tok_id, tok_token, tok_usuario, tok_fecha) FROM stdin;
1	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxMTkzMjQsImV4cCI6MTc4MzEyMjkyNCwidXNlcm5hbWUiOiJhZG1pbiJ9.8MnVi93-IPiCgP55u0UXkh5JJuyrq-o2ZIVzWp8mkR0	admin	2026-07-03 17:55:37.366652
2	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxMTk0NTcsImV4cCI6MTc4MzEyMzA1NywidXNlcm5hbWUiOiJhZXNwaW5vemEifQ.zG9HMTVnfrCdWoz_QvX5Z0NdkXm9on0qiKTKONSaAMk	aespinoza	2026-07-03 17:57:46.129167
3	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxMTk4OTgsImV4cCI6MTc4MzEyMzQ5OCwidXNlcm5hbWUiOiJhZG1pbiJ9.OMpmfVvn0p3ImqRucOYSmZJBXfPCgk8c01Ndol3TYKs	admin	2026-07-03 18:05:06.254351
4	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxMjEyNDIsImV4cCI6MTc4MzEyNDg0MiwidXNlcm5hbWUiOiJhZG1pbiJ9.UMeZTZ5YFIG-zcjEdL8EOsymHvEXpHuswQR5QdK7EhE	admin	2026-07-03 18:27:26.618619
5	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxMjEyNTYsImV4cCI6MTc4MzEyNDg1NiwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.UicrbZ0IZWq8GZI4u2CGus_j8Rw_FF5ZiSzxobvUeqA	coordinador	2026-07-03 18:29:01.92264
6	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzE0NDgsImV4cCI6MTc4MzE3NTA0OCwidXNlcm5hbWUiOiJhZG1pbiJ9.QJUqVAExtZwNY7tC3D2qR9QK5DeDmjH_YU3gGM7ICOc	admin	2026-07-04 08:30:54.836985
7	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzE4NjksImV4cCI6MTc4MzE3NTQ2OSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.sD98nJySlctVpIeIW4ma70SF7bYxhvuZLZJQ0Qa8BUI	coordinador	2026-07-04 08:31:37.655347
8	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzE5OTUsImV4cCI6MTc4MzE3NTU5NSwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.E9Gkn-Y5gQX0OP3uBJJAZFIUOaelOgJegPGw2TJDhxU	mzambrano	2026-07-04 08:33:48.233866
9	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzIwMzgsImV4cCI6MTc4MzE3NTYzOCwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.AqCW7S_REnqgOTHAh70Zq8l3_l39QHMf8TRJ_V8pkUM	mzambrano	2026-07-04 08:34:09.816946
10	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzIwNjEsImV4cCI6MTc4MzE3NTY2MSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.71G23M0S3yxcdAd-rp37OoWlisBZ5oY9L0u8Duz8Wt8	coordinador	2026-07-04 08:35:06.121618
11	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzI4NzUsImV4cCI6MTc4MzE3NjQ3NSwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.HQ28bElzYNZMA5mNjJJnZKVK57Eh4ixUhhh3vnhhBws	mzambrano	2026-07-04 08:48:01.975779
12	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzI4ODQsImV4cCI6MTc4MzE3NjQ4NCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.RtsEh48JkvsmuwULxpdUPP9saV7MGVWZrhK-Xpv7o9k	coordinador	2026-07-04 08:48:14.223685
13	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzI4OTksImV4cCI6MTc4MzE3NjQ5OSwidXNlcm5hbWUiOiJhZG1pbiJ9.Al-3f1G2v4T1BMq9pwYK_dK8uO65XPMf6MvaOCXyUwI	admin	2026-07-04 08:49:52.569361
14	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzMzMDQsImV4cCI6MTc4MzE3NjkwNCwidXNlcm5hbWUiOiJhZG1pbiJ9.ftcq2LdjYBLWQxVS4Hzhq7qm1YLd_wtWbdUSGZ0mIUM	admin	2026-07-04 08:55:21.335497
15	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzk1NzIsImV4cCI6MTc4MzE4MzE3MiwidXNlcm5hbWUiOiJhZG1pbiJ9.uQ9O2QSdcDlRC-EsCUbUoFwwRwQP8XNuK_oE-dtQd8E	admin	2026-07-04 10:40:04.522055
16	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzk2MDksImV4cCI6MTc4MzE4MzIwOSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.cC1cvMSvQSYOEIZVf5ZtBne4wnSKWhzL3ggoFetlKdM	coordinador	2026-07-04 10:40:17.695009
17	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxNzk4NjcsImV4cCI6MTc4MzE4MzQ2NywidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.XgIUF-7RR3oV4IbQ7S29fUrO96fwY4cExUxWRfnZevE	coordinador	2026-07-04 10:45:50.300744
18	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxODk2MTcsImV4cCI6MTc4MzE5MzIxNywidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.5Q_qw8i-8ATs12qGxeH7MCA81TzQfaMCJ2PwKe4bpsg	coordinador	2026-07-04 13:27:07.518283
19	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxODk2MzAsImV4cCI6MTc4MzE5MzIzMCwidXNlcm5hbWUiOiJhZG1pbiJ9.K8gc-gfzSMq79sLh568nfQEzZAFguVoQ5nhax97PjUI	admin	2026-07-04 13:27:22.140785
20	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxODk2NDMsImV4cCI6MTc4MzE5MzI0MywidXNlcm5hbWUiOiJhZG1pbiJ9.gYnreiHXwTjh9FLYu2cPTYNxqIW43PI04zBpbAYOb7s	admin	2026-07-04 13:28:35.727516
21	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxODk3MjAsImV4cCI6MTc4MzE5MzMyMCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.4evmQDMOZc9dHLCiBig5Gkdg8O2jbK_X0jSN3t1Qokg	coordinador	2026-07-04 13:28:58.157394
22	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxODk3NTksImV4cCI6MTc4MzE5MzM1OSwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.54j4v75waNL8O9F44I0gTks4iSYknKGek8Fp9tje5Fw	mzambrano	2026-07-04 13:33:17.258183
23	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTAwMDAsImV4cCI6MTc4MzE5MzYwMCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.o-32BamkiREvtktBkze4KVhAFOzVH4R4KE3Mff9PobE	coordinador	2026-07-04 13:52:09.599067
24	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTExMzIsImV4cCI6MTc4MzE5NDczMiwidXNlcm5hbWUiOiJhZG1pbiJ9.FPbozqMS_NR8_to1in2G1a6XozOUwaedx0yoqBQSmkA	admin	2026-07-04 13:52:42.657996
25	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTExNjUsImV4cCI6MTc4MzE5NDc2NSwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.ej97s1MskrN6FksdLyUx3hzah89Mntx_VSXjSbwaENU	mzambrano	2026-07-04 13:53:57.302868
26	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTEyNDIsImV4cCI6MTc4MzE5NDg0MiwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.0yMxPm7or0b-gX22BzmbFHomJUZ3L3rWfl9vqFROqo4	coordinador	2026-07-04 13:54:30.588626
27	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTEyODMsImV4cCI6MTc4MzE5NDg4MywidXNlcm5hbWUiOiJqY2VkZW5vIn0.6P-TxcKJNlS-oz_s9Da7OnNnIWCQYHV6e5Z6yp0pFeQ	jcedeno	2026-07-04 13:59:39.285035
28	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTE1ODAsImV4cCI6MTc4MzE5NTE4MCwidXNlcm5hbWUiOiJqY2VkZW5vIn0.h9dCc9Ox8BKTsC-6oZ9c8j1SAOmg34aRkpw3VLXbwIE	jcedeno	2026-07-04 14:17:25.644529
29	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTI2NDcsImV4cCI6MTc4MzE5NjI0NywidXNlcm5hbWUiOiJqY2VkZW5vIn0.H8gqaok6L_ubsfrpiP3sXZ6gZHsI615Zql1Y0zN-10U	jcedeno	2026-07-04 14:17:31.194042
30	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTI2NTIsImV4cCI6MTc4MzE5NjI1MiwidXNlcm5hbWUiOiJqY2VkZW5vIn0.cXcFhujQQGTFdIciYiTuQykk81pYru98sOT_Y6ozm_Y	jcedeno	2026-07-04 14:18:36.994377
31	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTI3MTksImV4cCI6MTc4MzE5NjMxOSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.ZpUFWq1A-NRugNOty-5Df8aDsAa0RIkwms0D4WJXck0	coordinador	2026-07-04 14:19:55.915256
32	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTI3OTgsImV4cCI6MTc4MzE5NjM5OCwidXNlcm5hbWUiOiJqY2VkZW5vIn0.kRKD55iW6BEt4TsLzynRZh9ahdPy8DUalDzgi4SKSKc	jcedeno	2026-07-04 14:20:25.385436
33	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTI4MjcsImV4cCI6MTc4MzE5NjQyNywidXNlcm5hbWUiOiJhZG1pbiJ9._X1LNND371gZiEQ3LspToQVF3anerxCOeSpBWfMezsc	admin	2026-07-04 14:20:47.46981
34	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTI5NTAsImV4cCI6MTc4MzE5NjU1MCwidXNlcm5hbWUiOiJhZG1pbiJ9.pCj_m4NC0oXVzm8JBH28ChfjwsDmXD-LJZObpuB29ok	admin	2026-07-04 14:22:53.073675
35	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTMyMjUsImV4cCI6MTc4MzE5NjgyNSwidXNlcm5hbWUiOiJhZG1pbiJ9.q1h9Bn-vyIBHeqX2wySFpNF1QtMdKsOs8RZiNA1TWiA	admin	2026-07-04 14:48:51.540127
36	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTQ1OTUsImV4cCI6MTc4MzE5ODE5NSwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.P2DW5dE5T-1fSsAq3bF6M-CgjNeBhiASMAIbWAf5N_s	mzambrano	2026-07-04 14:53:37.162429
37	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMxOTQ4MTksImV4cCI6MTc4MzE5ODQxOSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.p0Xq3bQmp1ED5Ap3ZBEt9eIhU4QGUkv0WmPLwhS7C0M	coordinador	2026-07-04 15:16:23.659164
38	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDQyMDQsImV4cCI6MTc4MzIwNzgwNCwidXNlcm5hbWUiOiJhZG1pbiJ9.4CUX5yT1IbCYNifsTQxUnBdPmVQP2XEV1iWz43WqcVs	admin	2026-07-04 17:30:13.089031
39	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDQyNTEsImV4cCI6MTc4MzIwNzg1MSwidXNlcm5hbWUiOiJhZG1pbiJ9.SC0i_sc7Etzhnta_2Mx0PqIpMHoP4CHht-PJee67o24	admin	2026-07-04 17:34:08.834591
40	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDQ0NTEsImV4cCI6MTc4MzIwODA1MSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.O7NnvVIJiKf7VqQmPEPVbxmZoiadnRQAuBIa2-T5Ueo	coordinador	2026-07-04 17:35:01.851129
41	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDQ1MDQsImV4cCI6MTc4MzIwODEwNCwidXNlcm5hbWUiOiJqY2VkZW5vIn0.rmZTDDv0SKztI9-QoynHPKylyYX0FRjG4zpbR9i18mc	jcedeno	2026-07-04 17:35:10.696389
42	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDQ1MTQsImV4cCI6MTc4MzIwODExNCwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.BVw-0RENXJtHzkCUpxzwyv8F5gPZQmKHwZQa57GnhEk	mzambrano	2026-07-04 18:24:54.416514
43	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDc0OTcsImV4cCI6MTc4MzIxMTA5NywidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.CfygbPO2yV_cjBD_vy9h_sx46UE_nVFG6X8V9MKGgNg	coordinador	2026-07-04 18:25:18.129545
44	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDc1MjAsImV4cCI6MTc4MzIxMTEyMCwidXNlcm5hbWUiOiJhZG1pbiJ9.1feC4aXIf_4Zao-rTT9cLihA8ehILNr51m-zDiklyb0	admin	2026-07-04 18:25:30.815603
45	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDc1MzMsImV4cCI6MTc4MzIxMTEzMywidXNlcm5hbWUiOiJqY2VkZW5vIn0.Hv6eUpEpXCSPK3YDC_UptH22pcXvY6hzjNYPreap9QI	jcedeno	2026-07-04 18:25:42.44508
46	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMDc1NDUsImV4cCI6MTc4MzIxMTE0NSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.FwpKYI2fFsx4BgCF0qCmIFDj-VJVz0j_yEApWamAmlQ	coordinador	2026-07-04 18:26:48.250514
47	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjU3MzcsImV4cCI6MTc4MzIyOTMzNywidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.RmsVnhAZUYXXyeV29upf7JOV-CTcUbUw-s03WHo6lL0	mzambrano	2026-07-04 23:29:14.559812
48	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjU3NTcsImV4cCI6MTc4MzIyOTM1NywidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.k68B5y5n8EcDZT5Ee_RqO-Ds_kgq1mo5V683EBvHQWY	coordinador	2026-07-04 23:29:56.825762
49	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjU3OTksImV4cCI6MTc4MzIyOTM5OSwidXNlcm5hbWUiOiJhZG1pbiJ9.7TbSGrwODuwWTMPwc9Lq302PYbjaAJ6BB4OA3vc_9S8	admin	2026-07-04 23:38:28.317851
50	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjYzMTEsImV4cCI6MTc4MzIyOTkxMSwidXNlcm5hbWUiOiJhZG1pbiJ9.-TZvSk6gBnNa8b1Uyx75E5kDtUg3n22OW-ni05rHW0s	admin	2026-07-04 23:51:43.840929
51	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjcxMDYsImV4cCI6MTc4MzIzMDcwNiwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.HdvHLMo2CHI7kYFohS4nHTEzqs6TVEPR0Is2TGm9FKc	coordinador	2026-07-04 23:52:04.536357
52	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjcxMjcsImV4cCI6MTc4MzIzMDcyNywidXNlcm5hbWUiOiJhZG1pbiJ9.L8OEn4xzUc8i_KQ9eVuA_dYhvcwK6MKF6QEqvcY9yqg	admin	2026-07-04 23:52:42.809061
53	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjcxNjYsImV4cCI6MTc4MzIzMDc2NiwidXNlcm5hbWUiOiJqY2VkZW5vIn0.ddW3jbLaC-ikT1Jcf2xzTQIgquxt7OpebvsQbJvX5jA	jcedeno	2026-07-04 23:53:01.354959
54	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjcxODUsImV4cCI6MTc4MzIzMDc4NSwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.gPUaBf7YIOEMSj9Ypdu1mrsxnDejCf-ybGCOPyn8aa8	mzambrano	2026-07-04 23:53:11.586212
55	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyMjcxOTQsImV4cCI6MTc4MzIzMDc5NCwidXNlcm5hbWUiOiJqY2VkZW5vIn0.mrBU5l8bvrP_XrTOisBr28VFhEIR0VMNZd2igTtGwGk	jcedeno	2026-07-04 23:54:04.725529
56	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjAxNDksImV4cCI6MTc4MzI2Mzc0OSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.ouF4d06s4vvTq_K485htOE8WUklLUC46zUIPmwoSGJQ	coordinador	2026-07-05 09:10:23.363832
57	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA2MjUsImV4cCI6MTc4MzI2NDIyNSwidXNlcm5hbWUiOiJhZG1pbiJ9.9Abicmo0ywl0GZbtSRBvwVZpXuDtwcKd8Y6wk81wGS0	admin	2026-07-05 09:11:07.419559
58	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA2NzAsImV4cCI6MTc4MzI2NDI3MCwidXNlcm5hbWUiOiJqY2VkZW5vIn0.obKbSgp9AHTGv4xg8vtJW20-bXH_HaFU4wPEC5ICQcE	jcedeno	2026-07-05 09:11:40.134298
59	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA3MDUsImV4cCI6MTc4MzI2NDMwNSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.3G5Yg5IbjMawTlKj-EH5dBIDC6PcHqJ72X1aUGsCUGY	coordinador	2026-07-05 09:11:50.723085
60	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA3MTIsImV4cCI6MTc4MzI2NDMxMiwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.8BMYTfvBDqngcwkY8E6GvYgy-yl3vse-zbKsmYLH0Yc	coordinador	2026-07-05 09:11:56.637403
61	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA3MTksImV4cCI6MTc4MzI2NDMxOSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.Ec4r_t7kvp9qvuRf4yA7aTW7VmqoVjpa3H_J1bCRSoM	coordinador	2026-07-05 09:12:54.300939
62	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA3NzcsImV4cCI6MTc4MzI2NDM3NywidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.bqRrBvZ9HWeQsiTTZHoSWS6rM00nYCgjoP-Gn8MzOmY	coordinador	2026-07-05 09:13:42.114234
63	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA4MjQsImV4cCI6MTc4MzI2NDQyNCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.jd58DVfhFp0CokaO3noym8sWruS_m8ca8JcIXaLy7Xs	coordinador	2026-07-05 09:15:43.298667
64	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjA5NDQsImV4cCI6MTc4MzI2NDU0NCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.tNERGdLlZVYGyo--sghreo9nWDUU5hdd1fItXLeFc9U	coordinador	2026-07-05 09:30:07.521144
65	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjE4MDksImV4cCI6MTc4MzI2NTQwOSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.w3ZLeg_2Q3D33ZmYknSaRF8pS76IrmzOiFyFLqf_kUU	coordinador	2026-07-05 09:31:33.486644
66	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjE4OTcsImV4cCI6MTc4MzI2NTQ5NywidXNlcm5hbWUiOiJqY2VkZW5vIn0.qNoChWMnso2A3ImfS5N3eQUMI_FFhDSY2BjPXtrHl0g	jcedeno	2026-07-05 09:31:50.652281
67	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjE5MTMsImV4cCI6MTc4MzI2NTUxMywidXNlcm5hbWUiOiJhZG1pbiJ9.LZXHCFj_pIYe7NO1pTo_Iw93S-jdKO8CYYW9ZR_vEQY	admin	2026-07-05 09:32:51.951035
68	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjE5ODgsImV4cCI6MTc4MzI2NTU4OCwidXNlcm5hbWUiOiJhZG1pbiJ9.QnPrtvMQDisavhA5AG8iTXPKtdY8zooeseSloPlHB1Q	admin	2026-07-05 09:33:32.3725
69	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIwMTgsImV4cCI6MTc4MzI2NTYxOCwidXNlcm5hbWUiOiIwOTMwNTA2MjMzIn0.RPmERizEU3LOEN-og3PAFRhtCxVuYZ_0YTp9YKMvgXc	0930506233	2026-07-05 09:34:17.504399
70	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIwNjEsImV4cCI6MTc4MzI2NTY2MSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.p307SgbFfkgIlX8gRitAuMWKNIXapWBQg85W3QIT1W8	coordinador	2026-07-05 09:34:28.52573
71	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIwNzEsImV4cCI6MTc4MzI2NTY3MSwidXNlcm5hbWUiOiJqY2VkZW5vIn0.fWW0jkOqqylU-1r8BpjfXXWdDROv3A4e1wqevJeQ5_Q	jcedeno	2026-07-05 09:34:34.4995
72	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIwOTYsImV4cCI6MTc4MzI2NTY5NiwidXNlcm5hbWUiOiJqY2VkZW5vIn0.ojuYxcghy3GZ3YXzsJ56l4yCs-H36cppIzR-xKQeRrk	jcedeno	2026-07-05 09:35:42.113612
73	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIxNDUsImV4cCI6MTc4MzI2NTc0NSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.eP7RUrbQLCknygFr_iKSKhd23LfsWFK8oq3Q5Zk9WOw	coordinador	2026-07-05 09:36:27.45171
74	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIxOTAsImV4cCI6MTc4MzI2NTc5MCwidXNlcm5hbWUiOiJhZG1pbiJ9.VrgN4D4PD_1jzzgUrke2kyvs4LlZvpiHr27M5qoQE-o	admin	2026-07-05 09:36:53.53385
75	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIyMTcsImV4cCI6MTc4MzI2NTgxNywidXNlcm5hbWUiOiJhZG1pbiJ9.RZ5Xeg4-A4VRo0_nm605nQb_At5oUeuqgm8bduRfzRg	admin	2026-07-05 09:36:59.892288
76	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIyMzAsImV4cCI6MTc4MzI2NTgzMCwidXNlcm5hbWUiOiIwOTg3NjU0MzIyIn0.A9zdDX9T3YPiJ2zCON-UC-ATnm5wyLm6o94bKXmMLB0	0987654322	2026-07-05 09:37:52.005148
77	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIyNzgsImV4cCI6MTc4MzI2NTg3OCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.zqTDIWk06ZshXMrRqStdH9F-hBtp2nzgslAjpHNmge0	coordinador	2026-07-05 09:38:07.490459
78	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjIyOTgsImV4cCI6MTc4MzI2NTg5OCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.O2vVNalfusekFWU3l5miaVZhx5fxMb104fGxvV4jPaY	coordinador	2026-07-05 09:40:08.699357
79	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI0MTMsImV4cCI6MTc4MzI2NjAxMywidXNlcm5hbWUiOiJqY2VkZW5vIn0.DFKgdVht7fTiUxRJXUJI3BeDq3VxlKSdUCjzqaj19YE	jcedeno	2026-07-05 09:40:30.10663
80	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI0MzEsImV4cCI6MTc4MzI2NjAzMSwidXNlcm5hbWUiOiJqY2VkZW5vIn0.jKbyD7jblaXRlwVuzEfoy3Cb8ZlOKNKEb9k-knRMDDQ	jcedeno	2026-07-05 09:40:32.881897
81	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI0NDIsImV4cCI6MTc4MzI2NjA0MiwidXNlcm5hbWUiOiIwOTMwNTA2MjMzIn0.RVmJgI-Tsqonc7Lbvfl8TyCr356uD_WH2pan3K-a-Co	0930506233	2026-07-05 09:41:06.352728
82	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI0NjgsImV4cCI6MTc4MzI2NjA2OCwidXNlcm5hbWUiOiJqY2VkZW5vIn0.GOmSHfxnljkIrPuDTgHm1GXIE8eWi96qo-evb1SsmBw	jcedeno	2026-07-05 09:41:32.663496
83	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI0OTUsImV4cCI6MTc4MzI2NjA5NSwidXNlcm5hbWUiOiJhZG1pbiJ9.sMIox2z4L8pRrpbjZGtcOa9SrBeF15pcLVdl-USvBtY	admin	2026-07-05 09:41:58.760076
84	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI1MjMsImV4cCI6MTc4MzI2NjEyMywidXNlcm5hbWUiOiJqY2VkZW5vIn0.5v856nn2txRunm_JEm500uCFri7_oWyDB4EcmiCxDWg	jcedeno	2026-07-05 09:42:17.447695
85	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI1NDMsImV4cCI6MTc4MzI2NjE0MywidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.frk-9MLW2xv3jJh4ikoJLMByDg221_mWJUieRnfUmvc	mzambrano	2026-07-05 09:42:31.789204
86	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjI1NjAsImV4cCI6MTc4MzI2NjE2MCwidXNlcm5hbWUiOiIwOTMwNTA2MjMzIn0.7dai62TtwUGJL7-Av_r9h3e8yopBgUhbhM5PQ5o4KQo	0930506233	2026-07-05 09:42:57.905933
87	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjUyNzIsImV4cCI6MTc4MzI2ODg3MiwidXNlcm5hbWUiOiJqY2VkZW5vIn0.fnxlVl8r97n6vuLRm8fO8r4hu2qLnpBlZx5Pke0PIOw	jcedeno	2026-07-05 10:28:13.59058
88	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjUyOTYsImV4cCI6MTc4MzI2ODg5NiwidXNlcm5hbWUiOiIwOTMwNTA2MjMzIn0.dPQ_JTsBKClLleT3rzMxmFzXQ8s8kfCeL36doW949kI	0930506233	2026-07-05 10:28:32.776774
89	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjUzMTUsImV4cCI6MTc4MzI2ODkxNSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.oJetPyUqCoS30N91-LPGHQ-GzzdmpuHQVmJBXZ9tPcg	coordinador	2026-07-05 10:29:49.545695
90	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjUzOTEsImV4cCI6MTc4MzI2ODk5MSwidXNlcm5hbWUiOiJhZG1pbiJ9.klHOINpGyCW7On54-WYuxcSVr2WAu5HIsbLmm1Hzd-4	admin	2026-07-05 10:32:39.664178
91	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjU1NjksImV4cCI6MTc4MzI2OTE2OSwidXNlcm5hbWUiOiIwOTMwNTA2MjMzIn0.uZsq_LQk8Ne3OatnnDwFVGYbJ4dKxFQnoFZqEU-kNDI	0930506233	2026-07-05 10:33:15.549088
92	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjU1OTgsImV4cCI6MTc4MzI2OTE5OCwidXNlcm5hbWUiOiJqY2VkZW5vIn0.Hobh_6iHNtUONwF-N1B0u-tbr2MW9uiaOEOv-UsYyyo	jcedeno	2026-07-05 10:33:28.141396
93	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjcwOTYsImV4cCI6MTc4MzI3MDY5NiwidXNlcm5hbWUiOiJqY2VkZW5vIn0.IEsMG1FcDglo_mZ6sSLMlB9ByP4RpwF9k8exkqgb3Bk	jcedeno	2026-07-05 10:58:21.539358
94	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjcxMDUsImV4cCI6MTc4MzI3MDcwNSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.XpF7T4NIO6nXgtsCobD1rwYZtSHhP7d7s5jz_gNOulQ	coordinador	2026-07-05 11:15:49.20233
95	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjgxNTMsImV4cCI6MTc4MzI3MTc1MywidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.-iyQ5d1H65VyCJ7GCm5ToblxkbjUH24lrUOuIelCKvU	mzambrano	2026-07-05 11:15:56.638224
96	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjgxNjAsImV4cCI6MTc4MzI3MTc2MCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.Wt9ugKS5u8NZMaomlqia0B1javUGGmayGp3P-AmzTuU	coordinador	2026-07-05 11:16:21.260347
97	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjgyMTcsImV4cCI6MTc4MzI3MTgxNywidXNlcm5hbWUiOiJhZG1pbiJ9.RLswRwvThaTGIUyQWsigD1-eW-_sdTjx1CVwh69ecTo	admin	2026-07-05 11:18:02.940669
98	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjgyODYsImV4cCI6MTc4MzI3MTg4NiwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.mAdhv9bODDXVBafQqInPrVqiQS5Loey-ThArh8087TM	0987654321	2026-07-05 11:18:17.902164
99	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjgzMDAsImV4cCI6MTc4MzI3MTkwMCwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.KCSidsFsgVWopj92cpNnjblgTRUGCAOBC2ZZhckZUDw	coordinador	2026-07-05 11:19:09.599191
100	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjgzNTIsImV4cCI6MTc4MzI3MTk1MiwidXNlcm5hbWUiOiJhZG1pbiJ9._V0bwdzVFASVXulAu1HiCrJ3o9Xs4_r33FCPRAiRzz8	admin	2026-07-05 11:19:30.509879
101	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjgzNzMsImV4cCI6MTc4MzI3MTk3MywidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.BVBMzgXs2geGXehouWCc_ZNbzxeb8aWv7s_cv0LHlAc	coordinador	2026-07-05 11:19:56.205902
102	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjg0MDAsImV4cCI6MTc4MzI3MjAwMCwidXNlcm5hbWUiOiJhZG1pbiJ9._a_kKdhP6p2SdRmAGZGmq7tdzjF8vmvQDyOAD0bRXcA	admin	2026-07-05 11:28:27.813467
103	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjg5MTIsImV4cCI6MTc4MzI3MjUxMiwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.yhPbF0U8wMLKs9KTj15mMrcR0tGgcTXPMPelGVmvssQ	0987654321	2026-07-05 11:28:36.69302
104	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjg5MjIsImV4cCI6MTc4MzI3MjUyMiwidXNlcm5hbWUiOiJqY2VkZW5vIn0.Ve7MiYL_IZ8k-2stsokmOcBN9qvPq3Snj6huzTRQpMo	jcedeno	2026-07-05 11:28:45.107282
105	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjg5MjksImV4cCI6MTc4MzI3MjUyOSwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.SjGkWYyJ27QWWxwXbFnTG-1cYX47ykOSYdhu79BTH5M	0987654321	2026-07-05 11:28:58.579258
106	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjg5NDIsImV4cCI6MTc4MzI3MjU0MiwidXNlcm5hbWUiOiJtemFtYnJhbm8ifQ.ze8ZcsxMWRJ8XmfmwTMz3u4xlEmqwXREyH-bcJ1JODQ	mzambrano	2026-07-05 11:29:06.869678
107	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjg5NzUsImV4cCI6MTc4MzI3MjU3NSwidXNlcm5hbWUiOiJhZG1pbiJ9.ZXBwnCcipwz2vJ_11wkvB3w7Yk5DkxhydkqPCdQqpNk	admin	2026-07-05 11:29:55.361227
108	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjg5OTksImV4cCI6MTc4MzI3MjU5OSwidXNlcm5hbWUiOiIwMTIzNDU2Nzg4In0.eFmTtPh8OYnNvhLvpH8V5pBcgPe0XZrQlv4mnxvvUI0	0123456788	2026-07-05 11:30:31.049501
109	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkwMzQsImV4cCI6MTc4MzI3MjYzNCwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.ohOIj-gNvWe2urwgGDJn5K3XDGlDV04FZNFJbzgydLM	0987654321	2026-07-05 11:30:39.467306
110	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkwNDUsImV4cCI6MTc4MzI3MjY0NSwidXNlcm5hbWUiOiJhZG1pbiJ9.3vWoQ7kpiIMCAUfCHTIFL-lSNi4ZsdIvIXZR8Esi6b0	admin	2026-07-05 11:31:55.386413
111	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkxMjAsImV4cCI6MTc4MzI3MjcyMCwidXNlcm5hbWUiOiJhZG1pbiJ9.SUJ5jyvdDYto66A0V4zf5P88zGdJbdRPP4P1XjFUEaA	admin	2026-07-05 11:34:03.368519
112	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkyNDgsImV4cCI6MTc4MzI3Mjg0OCwidXNlcm5hbWUiOiJhZG1pbiJ9.3LRIX09xfx8ADoP-XOebZqcK1RsSLVOZJzHIa0jnIRk	admin	2026-07-05 11:35:28.260128
113	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkzMzAsImV4cCI6MTc4MzI3MjkzMCwidXNlcm5hbWUiOiIwOTg3NTQzMjExIn0.hdl3SFTUjQbEFrrND5Sqdm1kWnpVY8jz5FxtmTZPhHA	0987543211	2026-07-05 11:35:47.403363
114	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkzNTEsImV4cCI6MTc4MzI3Mjk1MSwidXNlcm5hbWUiOiIwOTg3NTQzMjExIn0.31H7z0pKQagisRYBgMRErcxNmNBqp0WQt12ijub4RjM	0987543211	2026-07-05 11:35:54.09301
115	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkzNTgsImV4cCI6MTc4MzI3Mjk1OCwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.yR5ATlz4CcQ322qqH8_j1vhb-NCl30VIz_4bofa4gWk	0987654321	2026-07-05 11:36:02.274583
116	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkzNjYsImV4cCI6MTc4MzI3Mjk2NiwidXNlcm5hbWUiOiIwOTg3NTQzMjExIn0.dmyP0HILs0U_uxsGH9_ImJwdkxAb4nMVAh2CUEPxr9c	0987543211	2026-07-05 11:36:09.799622
117	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjkzODYsImV4cCI6MTc4MzI3Mjk4NiwidXNlcm5hbWUiOiIwMTIzNDU2Nzg4In0.tfMhxrQjWyvyRFcpbYSjFt2z2MV1va8s1NniXCM--BI	0123456788	2026-07-05 11:36:36.877376
118	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNjk0MDMsImV4cCI6MTc4MzI3MzAwMywidXNlcm5hbWUiOiIwOTg3NTQzMjExIn0.fwgWRByURLvD7SXpcThG8uCn--EsM2b6iG9xXqtGGss	0987543211	2026-07-05 11:36:49.608671
119	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNzA1MzUsImV4cCI6MTc4MzI3NDEzNSwidXNlcm5hbWUiOiIwOTg3NTQzMjExIn0.xjMCl_NAueKGEJQx8ZxJHm-BerohR_qFvB7eWqpN5ys	0987543211	2026-07-05 11:55:42.301727
120	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNzA1OTYsImV4cCI6MTc4MzI3NDE5NiwidXNlcm5hbWUiOiIwOTg3NTQzMjExIn0.gW9C4FX7p1FKBNuupkx35NZQvqbyK3raMw2-yVhKzLk	0987543211	2026-07-05 11:57:12.70056
121	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyNzA2NDMsImV4cCI6MTc4MzI3NDI0MywidXNlcm5hbWUiOiIwOTg3NjU0MzIyIn0.NdqZbeEw29fYKHF_jselwLJmUzIjVkur9e1vrNZxfJs	0987654322	2026-07-05 11:57:39.67533
122	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODc2NjcsImV4cCI6MTc4MzI5MTI2NywidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.w42_EhoiXGClsGUnpJP2d10_sKyIh271XfAxr3twzG8	0987654321	2026-07-05 16:41:12.566864
123	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODc2NzUsImV4cCI6MTc4MzI5MTI3NSwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.LyNR2d7RfulnOtCvllfOQS4WXnblAqme8q5yhoeD_aE	0987654321	2026-07-05 16:41:18.668786
124	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODc2ODEsImV4cCI6MTc4MzI5MTI4MSwidXNlcm5hbWUiOiIwOTMwNTA2MjMzIn0.r00FEHtDKe5PVY_Mf6fEvD3Vx4ucgASZ--VyYjx-XY0	0930506233	2026-07-05 16:42:59.415914
125	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODc3ODUsImV4cCI6MTc4MzI5MTM4NSwidXNlcm5hbWUiOiJhZG1pbiJ9.awTDcDaeVdzRzDMU29L1SbmaUVmHKNa0VbThdIMmwM8	admin	2026-07-05 16:43:16.661813
126	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODc4OTMsImV4cCI6MTc4MzI5MTQ5MywidXNlcm5hbWUiOiJhZG1pbiJ9.9UJJ2aUmCmpaL33HS1USw5eiMk6vgEJEssx1Ar4eRjA	admin	2026-07-05 16:47:59.69419
127	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgxMzMsImV4cCI6MTc4MzI5MTczMywidXNlcm5hbWUiOiJhZG1pbiJ9.85F8oNXbkQtrAaoFhEMuxWvgOydk5ZbVXHbgA7NPtww	admin	2026-07-05 16:49:21.306177
128	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgxNjQsImV4cCI6MTc4MzI5MTc2NCwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.HCzugTvIlB91iVuEiOpSZkRzLvkA_WHC2rx-2LD_A-Y	0987654321	2026-07-05 16:49:46.833795
129	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgxOTAsImV4cCI6MTc4MzI5MTc5MCwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.LfoVrmtDeZdh54v6Pvr21IP8H9G4JLk9nimgw_kEat8	0987654321	2026-07-05 16:50:07.889926
130	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgyMTEsImV4cCI6MTc4MzI5MTgxMSwidXNlcm5hbWUiOiJhZG1pbiJ9.L55Wv1gK4LKq_ALTCEXYPNNk7JCHc1Y6WpbOzA6UKqw	admin	2026-07-05 16:50:55.871584
131	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgyNTksImV4cCI6MTc4MzI5MTg1OSwidXNlcm5hbWUiOiJjb29yZGluYWRvciJ9.UnGcGddg4Zgz2aoWGDcfHuUOlVOCVKCgLmXMnsWGzN8	coordinador	2026-07-05 16:51:31.048828
132	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgyOTUsImV4cCI6MTc4MzI5MTg5NSwidXNlcm5hbWUiOiJhZG1pbiJ9.LAVrdXK5zMEn2Fx1oiJ4I2qyfjFtFX-wsurcQKJhHW0	admin	2026-07-05 16:51:46.689533
133	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgzMDksImV4cCI6MTc4MzI5MTkwOSwidXNlcm5hbWUiOiIwOTg3NjU0MzIyIn0.kc-GP6MiJ57Z19GdGrkapcCfc1tP0ZvmoSN3RwINcoA	0987654322	2026-07-05 16:52:22.210113
134	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgzNDYsImV4cCI6MTc4MzI5MTk0NiwidXNlcm5hbWUiOiIwOTg3NjU0MzIxIn0.zCaudQtYtJRc7zzLoravz4KGecbRBWzR4k0kBNHE6nQ	0987654321	2026-07-05 16:52:29.379082
135	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgzNTIsImV4cCI6MTc4MzI5MTk1MiwidXNlcm5hbWUiOiIwOTMwNTA2MjMzIn0.zLAq-Xp0DKK8zUvKXH1l3cN_DHP2c9Fw-a1EGEET_5g	0930506233	2026-07-05 16:53:11.793527
136	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODgzOTQsImV4cCI6MTc4MzI5MTk5NCwidXNlcm5hbWUiOiIwOTg3NjU0MzIyIn0.UgE4AnGMd3SB3FR15DaRpWkM4NANQ2Tpyuiq07s56N8	0987654322	2026-07-05 16:55:38.619179
137	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODg1NDIsImV4cCI6MTc4MzI5MjE0MiwidXNlcm5hbWUiOiJhZG1pbiJ9.Bbtmrmfe0_d1F0J3nEykBPkImud6Xuf59qy2uyaIg_o	admin	2026-07-05 16:58:47.452211
138	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODMyODkwNDIsImV4cCI6MTc4MzI5MjY0MiwidXNlcm5hbWUiOiJhZG1pbiJ9.0hEIIWvlanwJZViBJp2MFUGbKUdV-7WpR1qEg-rlpDM	admin	2026-07-05 17:06:03.604222
139	eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE3ODM1NTEzMzksImV4cCI6MTc4MzU1NDkzOSwidXNlcm5hbWUiOiJhZG1pbiJ9.RbvpJyqbHgLBt4pgJx4jvC2d9dxha2kDzi6WPB_ERSs	admin	2026-07-08 17:56:02.831991
\.


--
-- Data for Name: tb_tutoria; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_tutoria (tut_id, tut_estudiante_id, tut_docente_id, tut_asignatura_id, tut_tema, tut_descripcion, tut_fecha, tut_hora_inicio, tut_hora_fin, tut_modalidad, tut_estado, tut_asistencia, tut_state, tut_created_by, tut_created_date, tut_modified_by, tut_modified_date, tut_horario_id) FROM stdin;
2	2	1	2	Normalización de tablas	Repaso de tercera forma normal para el examen	2026-06-17	15:00:00	16:00:00	VIRTUAL	ATENDIDA	t	t	mzambrano	2026-07-01 22:41:32.066219	jcedeno	2026-07-04 14:17:02.750668	\N
1	1	1	1	Microservicios con Flask	Dudas sobre la arquitectura de microservicios del proyecto final	2026-06-15	10:00:00	11:00:00	PRESENCIAL	NO_ASISTIDA	f	t	aespinoza	2026-07-01 22:41:32.066219	jcedeno	2026-07-04 14:17:04.837517	\N
3	1	1	3	Herencia y polimorfismo	Necesito reforzar conceptos de POO	2026-06-19	09:00:00	10:00:00	PRESENCIAL	ATENDIDA	t	t	aespinoza	2026-07-01 22:41:32.066219	jcedeno	2026-07-04 14:17:52.261012	\N
5	2	1	3	Arquitectura MVC	\N	2026-07-06	10:00:00	12:00:00	PRESENCIAL	ATENDIDA	t	t	mzambrano	2026-07-04 18:38:03.534886	jcedeno	2026-07-04 23:52:58.492411	\N
6	3	1	3	Arquitectura MVC	Arquitectura MVC	2026-07-07	10:00:00	12:00:00	PRESENCIAL	CANCELADA	\N	t	0930506233	2026-07-05 09:34:12.864912	coordinador	2026-07-05 09:39:52.093285	7
7	3	1	3	Arquitectura MVC	Arquitectura MVC	2026-07-09	10:00:00	12:00:00	PRESENCIAL	CANCELADA	\N	t	0930506233	2026-07-05 09:40:59.546818	admin	2026-07-05 09:41:54.881106	8
4	2	\N	2	Dudas sobre triggers	xd	2026-07-07	13:53:00	17:53:00	VIRTUAL	CANCELADA	\N	t	mzambrano	2026-07-04 13:53:50.49801	mzambrano	2026-07-05 09:42:28.749298	\N
8	3	1	3	MVC	MVC	2026-07-09	10:00:00	12:00:00	PRESENCIAL	CONFIRMADA	\N	t	0930506233	2026-07-05 09:42:54.70243	jcedeno	2026-07-05 10:28:03.241565	8
9	3	1	4	Arboles	Arboles	2026-07-13	11:00:00	13:00:00	PRESENCIAL	CONFIRMADA	\N	t	0930506233	2026-07-05 10:33:11.976312	jcedeno	2026-07-05 10:33:25.677724	6
10	7	6	7	Primer parcial	Primer parcial	2026-07-08	12:00:00	15:00:00	PRESENCIAL	ATENDIDA	t	t	0987543211	2026-07-05 11:35:44.835487	0123456788	2026-07-05 11:36:34.438343	10
11	7	5	5	Matematicas	Matematicas	2026-07-08	10:00:00	15:01:00	PRESENCIAL	ATENDIDA	t	t	0987543211	2026-07-05 11:57:10.192061	0987654322	2026-07-05 16:53:37.109197	9
12	3	5	9	Quiero repasar la segunda semana	Quiero repasar la segunda semana	2026-07-18	20:00:00	22:00:00	PRESENCIAL	CONFIRMADA	\N	t	0930506233	2026-07-05 16:52:51.326785	0987654322	2026-07-05 16:54:12.161356	11
\.


--
-- Data for Name: tb_user; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_user (usr_id, usr_login, usr_password, usr_name, usr_mail, usr_state, usr_created_by, usr_created_date, usr_modified_by, usr_modified_date, usr_deleted_by, usr_deleted_date) FROM stdin;
1	admin	admin123	Administrador del Sistema	admin@ug.edu.ec	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
2	coordinador	coord123	María Coordinadora Pérez	coordinador@ug.edu.ec	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
3	jcedeno	docente123	Juan Carlos Cedeño	juan.cedenor@ug.edu.ec	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
4	lmorales	docente123	Lucía Morales Andrade	lucia.morales@ug.edu.ec	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
5	aespinoza	est123	Andrés Espinoza Vera	andres.espinoza@ug.edu.ec	t	system	2026-07-01 22:41:32.066219	\N	\N	\N	\N
7	0123456789	0123456789	Kevin Alejandro Guaranda Toala	kevs@ug.edu.ec	f	admin	2026-07-05 09:10:58.936263	\N	\N	admin	2026-07-05 09:32:25.947088
8	0930506233	0930506233	Arturo José Vásquez Cubero	avasquez.cub@ug.edu.ec	t	admin	2026-07-05 09:32:36.593868	\N	\N	\N	\N
9	0987654322	0987654322	Anthony Ricardo Abril Flor	aricardof@ug.edu.ec	t	admin	2026-07-05 09:36:42.95272	\N	\N	\N	\N
10	0987654321	0987654321	Juan Mora Frutilla	juanm@ug.edu.ec	t	admin	2026-07-05 10:32:18.001717	\N	\N	\N	\N
11	0123456788	0123456788	Wilmer de Jesús Macías Tomalá	wmacias@ug.edu.ec	t	admin	2026-07-05 11:29:50.625484	\N	\N	\N	\N
12	0945678902	0945678902	María José Zambrano Loor	maria.zambrano@ug.edu.ec	t	admin	2026-07-05 11:34:30.220209	\N	\N	\N	\N
6	mzambrano	est123	María Zambrano Loor	maria.zambrano@ug.edu.ec	f	system	2026-07-01 22:41:32.066219	\N	\N	admin	2026-07-05 11:34:57.975575
13	0987543211	0987543211	Daniela Isabel Cornejo Cando	dcornejo@ug.edu.ec	t	admin	2026-07-05 11:35:09.131465	\N	\N	\N	\N
\.


--
-- Data for Name: tb_user_rol; Type: TABLE DATA; Schema: dawa; Owner: postgres
--

COPY dawa.tb_user_rol (uro_id, uro_user_id, uro_rol_id, uro_state, uro_created_by, uro_created_date, uro_deleted_by, uro_deleted_date) FROM stdin;
1	1	1	t	system	2026-07-01 22:41:32.066219	\N	\N
3	3	3	t	system	2026-07-01 22:41:32.066219	\N	\N
4	4	3	t	system	2026-07-01 22:41:32.066219	\N	\N
5	5	4	t	system	2026-07-01 22:41:32.066219	\N	\N
6	6	4	t	system	2026-07-01 22:41:32.066219	\N	\N
8	7	4	t	admin	2026-07-05 09:10:59.303106	\N	\N
9	8	4	t	admin	2026-07-05 09:32:36.959704	\N	\N
10	9	3	t	admin	2026-07-05 09:36:43.323709	\N	\N
7	2	3	f	admin	2026-07-05 09:10:45.678745	\N	\N
2	2	2	t	system	2026-07-01 22:41:32.066219	admin	2026-07-05 09:10:45.617437
11	10	3	t	admin	2026-07-05 10:32:18.363975	\N	\N
12	11	3	t	admin	2026-07-05 11:29:50.998364	\N	\N
13	12	4	t	admin	2026-07-05 11:34:30.597032	\N	\N
14	13	4	t	admin	2026-07-05 11:35:09.506481	\N	\N
\.


--
-- Name: tb_asignatura_asi_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_asignatura_asi_id_seq', 9, true);


--
-- Name: tb_auditoria_acceso_aud_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_auditoria_acceso_aud_id_seq', 297, true);


--
-- Name: tb_bitacora_bit_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_bitacora_bit_id_seq', 2, true);


--
-- Name: tb_carrera_car_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_carrera_car_id_seq', 5, true);


--
-- Name: tb_chat_chat_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_chat_chat_id_seq', 1, false);


--
-- Name: tb_chat_mensaje_mensaje_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_chat_mensaje_mensaje_id_seq', 1, false);


--
-- Name: tb_conocimiento_ia_con_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_conocimiento_ia_con_id_seq', 8, true);


--
-- Name: tb_docente_doc_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_docente_doc_id_seq', 6, true);


--
-- Name: tb_estudiante_est_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_estudiante_est_id_seq', 7, true);


--
-- Name: tb_facultad_fac_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_facultad_fac_id_seq', 4, true);


--
-- Name: tb_horario_hor_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_horario_hor_id_seq', 11, true);


--
-- Name: tb_notificacion_not_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_notificacion_not_id_seq', 39, true);


--
-- Name: tb_paralelo_par_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_paralelo_par_id_seq', 10, true);


--
-- Name: tb_parametro_prm_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_parametro_prm_id_seq', 2, true);


--
-- Name: tb_periodo_prd_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_periodo_prd_id_seq', 3, true);


--
-- Name: tb_permiso_per_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_permiso_per_id_seq', 10, true);


--
-- Name: tb_rol_permiso_rpe_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_rol_permiso_rpe_id_seq', 18, true);


--
-- Name: tb_rol_rol_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_rol_rol_id_seq', 4, true);


--
-- Name: tb_seguimiento_seg_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_seguimiento_seg_id_seq', 2, true);


--
-- Name: tb_token_revocado_tok_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_token_revocado_tok_id_seq', 139, true);


--
-- Name: tb_tutoria_tut_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_tutoria_tut_id_seq', 12, true);


--
-- Name: tb_user_rol_uro_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_user_rol_uro_id_seq', 14, true);


--
-- Name: tb_user_usr_id_seq; Type: SEQUENCE SET; Schema: dawa; Owner: postgres
--

SELECT pg_catalog.setval('dawa.tb_user_usr_id_seq', 13, true);


--
-- Name: tb_asignatura tb_asignatura_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_asignatura
    ADD CONSTRAINT tb_asignatura_pkey PRIMARY KEY (asi_id);


--
-- Name: tb_auditoria_acceso tb_auditoria_acceso_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_auditoria_acceso
    ADD CONSTRAINT tb_auditoria_acceso_pkey PRIMARY KEY (aud_id);


--
-- Name: tb_bitacora tb_bitacora_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_bitacora
    ADD CONSTRAINT tb_bitacora_pkey PRIMARY KEY (bit_id);


--
-- Name: tb_carrera tb_carrera_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_carrera
    ADD CONSTRAINT tb_carrera_pkey PRIMARY KEY (car_id);


--
-- Name: tb_chat_mensaje tb_chat_mensaje_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_chat_mensaje
    ADD CONSTRAINT tb_chat_mensaje_pkey PRIMARY KEY (mensaje_id);


--
-- Name: tb_chat tb_chat_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_chat
    ADD CONSTRAINT tb_chat_pkey PRIMARY KEY (chat_id);


--
-- Name: tb_conocimiento_ia tb_conocimiento_ia_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_conocimiento_ia
    ADD CONSTRAINT tb_conocimiento_ia_pkey PRIMARY KEY (con_id);


--
-- Name: tb_docente tb_docente_doc_cedula_key; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_docente
    ADD CONSTRAINT tb_docente_doc_cedula_key UNIQUE (doc_cedula);


--
-- Name: tb_docente tb_docente_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_docente
    ADD CONSTRAINT tb_docente_pkey PRIMARY KEY (doc_id);


--
-- Name: tb_estudiante tb_estudiante_est_cedula_key; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_estudiante
    ADD CONSTRAINT tb_estudiante_est_cedula_key UNIQUE (est_cedula);


--
-- Name: tb_estudiante tb_estudiante_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_estudiante
    ADD CONSTRAINT tb_estudiante_pkey PRIMARY KEY (est_id);


--
-- Name: tb_facultad tb_facultad_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_facultad
    ADD CONSTRAINT tb_facultad_pkey PRIMARY KEY (fac_id);


--
-- Name: tb_horario tb_horario_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_horario
    ADD CONSTRAINT tb_horario_pkey PRIMARY KEY (hor_id);


--
-- Name: tb_notificacion tb_notificacion_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_notificacion
    ADD CONSTRAINT tb_notificacion_pkey PRIMARY KEY (not_id);


--
-- Name: tb_paralelo tb_paralelo_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_paralelo
    ADD CONSTRAINT tb_paralelo_pkey PRIMARY KEY (par_id);


--
-- Name: tb_parametro tb_parametro_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_parametro
    ADD CONSTRAINT tb_parametro_pkey PRIMARY KEY (prm_id);


--
-- Name: tb_parametro tb_parametro_prm_codigo_key; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_parametro
    ADD CONSTRAINT tb_parametro_prm_codigo_key UNIQUE (prm_codigo);


--
-- Name: tb_periodo tb_periodo_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_periodo
    ADD CONSTRAINT tb_periodo_pkey PRIMARY KEY (prd_id);


--
-- Name: tb_permiso tb_permiso_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_permiso
    ADD CONSTRAINT tb_permiso_pkey PRIMARY KEY (per_id);


--
-- Name: tb_rol_permiso tb_rol_permiso_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_rol_permiso
    ADD CONSTRAINT tb_rol_permiso_pkey PRIMARY KEY (rpe_id);


--
-- Name: tb_rol tb_rol_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_rol
    ADD CONSTRAINT tb_rol_pkey PRIMARY KEY (rol_id);


--
-- Name: tb_rol tb_rol_rol_name_key; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_rol
    ADD CONSTRAINT tb_rol_rol_name_key UNIQUE (rol_name);


--
-- Name: tb_seguimiento tb_seguimiento_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_seguimiento
    ADD CONSTRAINT tb_seguimiento_pkey PRIMARY KEY (seg_id);


--
-- Name: tb_token_revocado tb_token_revocado_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_token_revocado
    ADD CONSTRAINT tb_token_revocado_pkey PRIMARY KEY (tok_id);


--
-- Name: tb_tutoria tb_tutoria_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_tutoria
    ADD CONSTRAINT tb_tutoria_pkey PRIMARY KEY (tut_id);


--
-- Name: tb_user tb_user_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_user
    ADD CONSTRAINT tb_user_pkey PRIMARY KEY (usr_id);


--
-- Name: tb_user_rol tb_user_rol_pkey; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_user_rol
    ADD CONSTRAINT tb_user_rol_pkey PRIMARY KEY (uro_id);


--
-- Name: tb_user tb_user_usr_login_key; Type: CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_user
    ADD CONSTRAINT tb_user_usr_login_key UNIQUE (usr_login);


--
-- Name: idx_horario_disponible; Type: INDEX; Schema: dawa; Owner: postgres
--

CREATE INDEX idx_horario_disponible ON dawa.tb_horario USING btree (hor_asignatura_id, hor_ocupado, hor_fecha);


--
-- Name: idx_horario_docente; Type: INDEX; Schema: dawa; Owner: postgres
--

CREATE INDEX idx_horario_docente ON dawa.tb_horario USING btree (hor_docente_id, hor_dia_semana);


--
-- Name: idx_notificacion_user; Type: INDEX; Schema: dawa; Owner: postgres
--

CREATE INDEX idx_notificacion_user ON dawa.tb_notificacion USING btree (not_user_id, not_leida);


--
-- Name: idx_tutoria_docente; Type: INDEX; Schema: dawa; Owner: postgres
--

CREATE INDEX idx_tutoria_docente ON dawa.tb_tutoria USING btree (tut_docente_id, tut_fecha);


--
-- Name: idx_tutoria_estudiante; Type: INDEX; Schema: dawa; Owner: postgres
--

CREATE INDEX idx_tutoria_estudiante ON dawa.tb_tutoria USING btree (tut_estudiante_id);


--
-- Name: tb_chat fk_chat_estudiante; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_chat
    ADD CONSTRAINT fk_chat_estudiante FOREIGN KEY (chat_estudiante_id) REFERENCES dawa.tb_estudiante(est_id);


--
-- Name: tb_chat_mensaje fk_chat_mensaje; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_chat_mensaje
    ADD CONSTRAINT fk_chat_mensaje FOREIGN KEY (mensaje_chat_id) REFERENCES dawa.tb_chat(chat_id) ON DELETE CASCADE;


--
-- Name: tb_asignatura tb_asignatura_asi_carrera_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_asignatura
    ADD CONSTRAINT tb_asignatura_asi_carrera_id_fkey FOREIGN KEY (asi_carrera_id) REFERENCES dawa.tb_carrera(car_id);


--
-- Name: tb_bitacora tb_bitacora_bit_tutoria_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_bitacora
    ADD CONSTRAINT tb_bitacora_bit_tutoria_id_fkey FOREIGN KEY (bit_tutoria_id) REFERENCES dawa.tb_tutoria(tut_id);


--
-- Name: tb_carrera tb_carrera_car_facultad_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_carrera
    ADD CONSTRAINT tb_carrera_car_facultad_id_fkey FOREIGN KEY (car_facultad_id) REFERENCES dawa.tb_facultad(fac_id);


--
-- Name: tb_docente tb_docente_doc_user_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_docente
    ADD CONSTRAINT tb_docente_doc_user_id_fkey FOREIGN KEY (doc_user_id) REFERENCES dawa.tb_user(usr_id);


--
-- Name: tb_estudiante tb_estudiante_est_carrera_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_estudiante
    ADD CONSTRAINT tb_estudiante_est_carrera_id_fkey FOREIGN KEY (est_carrera_id) REFERENCES dawa.tb_carrera(car_id);


--
-- Name: tb_estudiante tb_estudiante_est_user_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_estudiante
    ADD CONSTRAINT tb_estudiante_est_user_id_fkey FOREIGN KEY (est_user_id) REFERENCES dawa.tb_user(usr_id);


--
-- Name: tb_horario tb_horario_hor_asignatura_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_horario
    ADD CONSTRAINT tb_horario_hor_asignatura_id_fkey FOREIGN KEY (hor_asignatura_id) REFERENCES dawa.tb_asignatura(asi_id);


--
-- Name: tb_horario tb_horario_hor_docente_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_horario
    ADD CONSTRAINT tb_horario_hor_docente_id_fkey FOREIGN KEY (hor_docente_id) REFERENCES dawa.tb_docente(doc_id);


--
-- Name: tb_horario tb_horario_hor_periodo_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_horario
    ADD CONSTRAINT tb_horario_hor_periodo_id_fkey FOREIGN KEY (hor_periodo_id) REFERENCES dawa.tb_periodo(prd_id);


--
-- Name: tb_notificacion tb_notificacion_not_user_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_notificacion
    ADD CONSTRAINT tb_notificacion_not_user_id_fkey FOREIGN KEY (not_user_id) REFERENCES dawa.tb_user(usr_id);


--
-- Name: tb_paralelo tb_paralelo_par_asignatura_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_paralelo
    ADD CONSTRAINT tb_paralelo_par_asignatura_id_fkey FOREIGN KEY (par_asignatura_id) REFERENCES dawa.tb_asignatura(asi_id);


--
-- Name: tb_paralelo tb_paralelo_par_docente_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_paralelo
    ADD CONSTRAINT tb_paralelo_par_docente_id_fkey FOREIGN KEY (par_docente_id) REFERENCES dawa.tb_docente(doc_id);


--
-- Name: tb_paralelo tb_paralelo_par_periodo_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_paralelo
    ADD CONSTRAINT tb_paralelo_par_periodo_id_fkey FOREIGN KEY (par_periodo_id) REFERENCES dawa.tb_periodo(prd_id);


--
-- Name: tb_rol_permiso tb_rol_permiso_rpe_permiso_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_rol_permiso
    ADD CONSTRAINT tb_rol_permiso_rpe_permiso_id_fkey FOREIGN KEY (rpe_permiso_id) REFERENCES dawa.tb_permiso(per_id);


--
-- Name: tb_rol_permiso tb_rol_permiso_rpe_rol_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_rol_permiso
    ADD CONSTRAINT tb_rol_permiso_rpe_rol_id_fkey FOREIGN KEY (rpe_rol_id) REFERENCES dawa.tb_rol(rol_id);


--
-- Name: tb_seguimiento tb_seguimiento_seg_estudiante_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_seguimiento
    ADD CONSTRAINT tb_seguimiento_seg_estudiante_id_fkey FOREIGN KEY (seg_estudiante_id) REFERENCES dawa.tb_estudiante(est_id);


--
-- Name: tb_seguimiento tb_seguimiento_seg_tutoria_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_seguimiento
    ADD CONSTRAINT tb_seguimiento_seg_tutoria_id_fkey FOREIGN KEY (seg_tutoria_id) REFERENCES dawa.tb_tutoria(tut_id);


--
-- Name: tb_tutoria tb_tutoria_tut_asignatura_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_tutoria
    ADD CONSTRAINT tb_tutoria_tut_asignatura_id_fkey FOREIGN KEY (tut_asignatura_id) REFERENCES dawa.tb_asignatura(asi_id);


--
-- Name: tb_tutoria tb_tutoria_tut_docente_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_tutoria
    ADD CONSTRAINT tb_tutoria_tut_docente_id_fkey FOREIGN KEY (tut_docente_id) REFERENCES dawa.tb_docente(doc_id);


--
-- Name: tb_tutoria tb_tutoria_tut_estudiante_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_tutoria
    ADD CONSTRAINT tb_tutoria_tut_estudiante_id_fkey FOREIGN KEY (tut_estudiante_id) REFERENCES dawa.tb_estudiante(est_id);


--
-- Name: tb_tutoria tb_tutoria_tut_horario_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_tutoria
    ADD CONSTRAINT tb_tutoria_tut_horario_id_fkey FOREIGN KEY (tut_horario_id) REFERENCES dawa.tb_horario(hor_id);


--
-- Name: tb_user_rol tb_user_rol_uro_rol_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_user_rol
    ADD CONSTRAINT tb_user_rol_uro_rol_id_fkey FOREIGN KEY (uro_rol_id) REFERENCES dawa.tb_rol(rol_id);


--
-- Name: tb_user_rol tb_user_rol_uro_user_id_fkey; Type: FK CONSTRAINT; Schema: dawa; Owner: postgres
--

ALTER TABLE ONLY dawa.tb_user_rol
    ADD CONSTRAINT tb_user_rol_uro_user_id_fkey FOREIGN KEY (uro_user_id) REFERENCES dawa.tb_user(usr_id);


--
-- PostgreSQL database dump complete
--

\unrestrict Eia9f1avJeJyafGdTeBcAId9b1axraNnJpT1QFrras8D8wdJqKrg8Fq16JM7BXw

