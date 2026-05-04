describe('Treatment Business Logic', () => {

  it('should calculate correct percentage distribution', () => {
    const treatments = [
      { status: 'PLANIFICADO' },
      { status: 'PLANIFICADO' },
      { status: 'EN_CURSO' },
      { status: 'FINALIZADO' },
      { status: 'FINALIZADO' }
    ];

    const total = treatments.length;

    const counts = {
      PLANIFICADO: treatments.filter(t => t.status === 'PLANIFICADO').length,
      EN_CURSO: treatments.filter(t => t.status === 'EN_CURSO').length,
      FINALIZADO: treatments.filter(t => t.status === 'FINALIZADO').length
    };

    expect(counts.PLANIFICADO).toBe(2);
    expect(counts.EN_CURSO).toBe(1);
    expect(counts.FINALIZADO).toBe(2);

    const percentagePlanificado = Math.round((counts.PLANIFICADO / total) * 100);
    const percentageEnCurso = Math.round((counts.EN_CURSO / total) * 100);
    const percentageFinalizado = Math.round((counts.FINALIZADO / total) * 100);

    expect(percentagePlanificado).toBe(40);
    expect(percentageEnCurso).toBe(20);
    expect(percentageFinalizado).toBe(40);
  });

  it('should validate treatment status transitions', () => {
    const validTransitions: Record<string, string[]> = {
      PLANIFICADO: ['EN_CURSO'],
      EN_CURSO: ['FINALIZADO'],
      FINALIZADO: []
    };

    const canTransition = (current: string, next: string) => {
      return validTransitions[current].includes(next);
    };

    expect(canTransition('PLANIFICADO', 'EN_CURSO')).toBe(true);
    expect(canTransition('EN_CURSO', 'FINALIZADO')).toBe(true);
    expect(canTransition('FINALIZADO', 'PLANIFICADO')).toBe(false);
  });

});
