import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  param,
  patch,
  post,
  put,
  requestBody,
  response,
} from '@loopback/rest';
import {EFactures} from '../models';
import {EFacturesRepository} from '../repositories';

export class EFacturesController {
  constructor(
    @repository(EFacturesRepository)
    public eFacturesRepository: EFacturesRepository,
  ) { }

  @post('/e_factures')
  @response(200, {
    description: 'EFactures model instance',
    content: {'application/json': {schema: getModelSchemaRef(EFactures)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(EFactures, {
            title: 'NewEFactures',
            exclude: ['id'],
          }),
        },
      },
    })
    eFactures: Omit<EFactures, 'id'>,
  ): Promise<EFactures> {
    return this.eFacturesRepository.create(eFactures);
  }

  @get('/e_factures/count')
  @response(200, {
    description: 'EFactures model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(@param.where(EFactures) where?: Where<EFactures>): Promise<Count> {
    return this.eFacturesRepository.count(where);
  }

  @get('/e_factures')
  @response(200, {
    description: 'Array of EFactures model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(EFactures, {includeRelations: true}),
        },
      },
    },
  })
  async find(@param.filter(EFactures) filter?: Filter<EFactures>): Promise<EFactures[]> {
    return this.eFacturesRepository.find(filter);
  }

  @patch('/e_factures')
  @response(200, {
    description: 'EFactures PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(EFactures, {partial: true}),
        },
      },
    })
    eFactures: EFactures,
    @param.where(EFactures) where?: Where<EFactures>,
  ): Promise<Count> {
    return this.eFacturesRepository.updateAll(eFactures, where);
  }

  @get('/e_factures/{id}')
  @response(200, {
    description: 'EFactures model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(EFactures, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(EFactures, {exclude: 'where'}) filter?: FilterExcludingWhere<EFactures>,
  ): Promise<EFactures> {
    return this.eFacturesRepository.findById(id, filter);
  }

  @patch('/e_factures/{id}')
  @response(204, {
    description: 'EFactures PATCH success',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(EFactures, {partial: true}),
        },
      },
    })
    eFactures: EFactures,
  ): Promise<void> {
    await this.eFacturesRepository.updateById(id, eFactures);
  }

  @put('/e_factures/{id}')
  @response(204, {
    description: 'EFactures PUT success',
  })
  async replaceById(
    @param.path.number('id') id: number,
    @requestBody() eFactures: EFactures,
  ): Promise<void> {
    await this.eFacturesRepository.replaceById(id, eFactures);
  }

  @del('/e_factures/{id}')
  @response(204, {
    description: 'EFactures DELETE success',
  })
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    await this.eFacturesRepository.deleteById(id);
  }
}
